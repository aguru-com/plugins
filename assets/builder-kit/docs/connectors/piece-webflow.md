# Webflow

Design, build, and launch responsive websites visually

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-webflow'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> Connect your Webflow account. On the Webflow consent screen, pick every site you want Activepieces to reach; sites you leave out stay invisible to every action and trigger. Connections made before the move to Webflow API v2 need to be reconnected.

## Actions

### `create_collection_item`

**Create Collection Item.** Creates a new item in a Webflow CMS collection. Provide the collection ID and the field values (keyed by field slug); optionally mark the item as archived or draft. Use to add CMS content like blog posts or products. Each call creates a distinct item, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `site_id` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `collection_id` | string | yes |  | Collection. A value the product loads from the provider, such as an id; write the value itself. |
| `collection_fields` | object | yes |  | Collection Fields. An object whose fields depend on other inputs; the product shows them. |
| `is_archived` | boolean | no |  | Is Archived. Whether the item is archived or not. |
| `is_draft` | boolean | no |  | Is Draft. Whether the item is a draft or not. |

Output fields:

- `id`: Item ID
- `cmsLocaleId`: Locale ID
- `lastPublished`: Last Published (datetime)
- `lastUpdated`: Last Updated (datetime)
- `createdOn`: Created On (datetime)
- `isArchived`: Archived (boolean)
- `isDraft`: Draft (boolean)
- `fieldData`: Field Data (an object whose keys vary)

### `delete_collection_item`

**Delete an item in a collection.** Permanently deletes a single item from a Webflow CMS collection, identified by collection ID and item ID. Use when an agent needs to remove existing CMS content. Repeating the call after the item is gone has no further effect, so it is effectively idempotent on the same item ID. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `site_id` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `collection_id` | string | yes |  | Collection. A value the product loads from the provider, such as an id; write the value itself. |
| `collection_item_id` | string | yes |  | Collection Item. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `collectionItemId`: Item ID

### `update_collection_item`

**Update an item in a collection.** Updates an existing Webflow CMS collection item, identified by collection ID and item ID, overwriting the supplied field values (keyed by field slug) and the archived/draft flags. Use to edit existing CMS content. Idempotent: applying the same field values repeatedly yields the same item state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `site_id` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `collection_id` | string | yes |  | Collection. A value the product loads from the provider, such as an id; write the value itself. |
| `collection_item_id` | string | yes |  | Collection Item. A value the product loads from the provider, such as an id; write the value itself. |
| `collection_fields` | object | yes |  | Collection Fields. An object whose fields depend on other inputs; the product shows them. |
| `is_archived` | boolean | no |  | Is Archived. Whether the item is archived or not. |
| `is_draft` | boolean | no |  | Is Draft. Whether the item is a draft or not. |

Output fields:

- `id`: Item ID
- `cmsLocaleId`: Locale ID
- `lastPublished`: Last Published (datetime)
- `lastUpdated`: Last Updated (datetime)
- `createdOn`: Created On (datetime)
- `isArchived`: Archived (boolean)
- `isDraft`: Draft (boolean)
- `fieldData`: Field Data (an object whose keys vary)

### `find_collection_item`

**Find a Collection Item by Field.** Searches a Webflow CMS collection for items whose given field name exactly matches the supplied value, optionally capped by a max-results limit. Use to look up an item by a known field value (e.g. slug or name) before reading or updating it. Read-only and idempotent. Note: matching is an exact equality filter applied client-side over the fetched items, not a fuzzy or paginated server search. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `site_id` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `collection_id` | string | yes |  | Collection. A value the product loads from the provider, such as an id; write the value itself. |
| `field_name` | string | yes |  | Field Name. The name of the field to search by. |
| `field_value` | string | yes |  | Field Value. The value of the field to search for. |
| `max_results` | number | no |  | Max Results. The maximum number of results to return. |

Output fields:

- `success`: Found (boolean)
- `result`: Matching Items
- `result[].id`: Item ID
- `result[].cmsLocaleId`: Locale ID
- `result[].lastPublished`: Last Published (datetime)
- `result[].lastUpdated`: Last Updated (datetime)
- `result[].createdOn`: Created On (datetime)
- `result[].isArchived`: Archived (boolean)
- `result[].isDraft`: Draft (boolean)
- `result[].fieldData`: Field Data (an object whose keys vary)

### `get_collection_item`

**Get a Collection Item by ID.** Retrieves a single Webflow CMS collection item by its collection ID and item ID. Use when the agent already knows the item ID and needs its full field data; if the ID is unknown, find it first with Find a Collection Item by Field. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `site_id` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `collection_id` | string | yes |  | Collection. A value the product loads from the provider, such as an id; write the value itself. |
| `collection_item_id` | string | yes |  | Collection Item. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Item ID
- `cmsLocaleId`: Locale ID
- `lastPublished`: Last Published (datetime)
- `lastUpdated`: Last Updated (datetime)
- `createdOn`: Created On (datetime)
- `isArchived`: Archived (boolean)
- `isDraft`: Draft (boolean)
- `fieldData`: Field Data (an object whose keys vary)

### `fulfill_order`

**Fulfill an order.** Marks an existing Webflow Ecommerce order as fulfilled, identified by site ID and order ID, optionally sending the customer a fulfillment email. Use after shipping or completing an order. Setting fulfilled state is idempotent, but enabling the email may resend a notification, so prefer leaving it off when retrying. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `site_id` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `order_id` | string | yes |  | Order. A value the product loads from the provider, such as an id; write the value itself. |
| `send_order_fulfilled_email` | boolean | no |  | Send Order Fulfilled Email. Send an email to the customer that their order has been fulfilled. |

Output fields:

- `orderId`: Order ID
- `status`: Status
- `comment`: Comment
- `orderComment`: Customer Comment
- `acceptedOn`: Accepted On (datetime)
- `fulfilledOn`: Fulfilled On (datetime)
- `refundedOn`: Refunded On (datetime)
- `disputedOn`: Disputed On (datetime)
- `disputeLastStatus`: Dispute Status
- `customerPaid`: Customer Paid
- `customerPaid.value`: Amount (number)
- `customerPaid.unit`: Currency
- `customerPaid.string`: Formatted Amount
- `netAmount`: Net Amount
- `netAmount.value`: Amount (number)
- `netAmount.unit`: Currency
- `netAmount.string`: Formatted Amount
- `customerInfo`: Customer
- `customerInfo.fullName`: Full Name
- `customerInfo.email`: Email (email)
- `shippingAddress`: Shipping Address
- `shippingAddress.addressee`: Addressee
- `shippingAddress.line1`: Line 1
- `shippingAddress.line2`: Line 2
- `shippingAddress.city`: City
- `shippingAddress.state`: State
- `shippingAddress.country`: Country
- `shippingAddress.postalCode`: Postal Code
- `shippingProvider`: Shipping Provider
- `shippingTracking`: Tracking Number
- `shippingTrackingURL`: Tracking URL (url)
- `purchasedItems`: Purchased Items
- `purchasedItems[].productId`: Product ID
- `purchasedItems[].productName`: Product Name
- `purchasedItems[].variantId`: Variant ID
- `purchasedItems[].variantName`: Variant Name
- `purchasedItems[].variantSKU`: Variant SKU
- `purchasedItems[].count`: Quantity (number)
- `purchasedItemsCount`: Purchased Items Count (number)
- `isShippingRequired`: Shipping Required (boolean)
- `paymentProcessor`: Payment Processor

### `unfulfill_order`

**Unfulfill an order.** Reverts an existing Webflow Ecommerce order back to an unfulfilled state, identified by site ID and order ID. Use to undo a fulfillment marking. Idempotent: re-running on an already-unfulfilled order leaves it unfulfilled. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `site_id` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `order_id` | string | yes |  | Order. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `orderId`: Order ID
- `status`: Status
- `comment`: Comment
- `orderComment`: Customer Comment
- `acceptedOn`: Accepted On (datetime)
- `fulfilledOn`: Fulfilled On (datetime)
- `refundedOn`: Refunded On (datetime)
- `disputedOn`: Disputed On (datetime)
- `disputeLastStatus`: Dispute Status
- `customerPaid`: Customer Paid
- `customerPaid.value`: Amount (number)
- `customerPaid.unit`: Currency
- `customerPaid.string`: Formatted Amount
- `netAmount`: Net Amount
- `netAmount.value`: Amount (number)
- `netAmount.unit`: Currency
- `netAmount.string`: Formatted Amount
- `customerInfo`: Customer
- `customerInfo.fullName`: Full Name
- `customerInfo.email`: Email (email)
- `shippingAddress`: Shipping Address
- `shippingAddress.addressee`: Addressee
- `shippingAddress.line1`: Line 1
- `shippingAddress.line2`: Line 2
- `shippingAddress.city`: City
- `shippingAddress.state`: State
- `shippingAddress.country`: Country
- `shippingAddress.postalCode`: Postal Code
- `shippingProvider`: Shipping Provider
- `shippingTracking`: Tracking Number
- `shippingTrackingURL`: Tracking URL (url)
- `purchasedItems`: Purchased Items
- `purchasedItems[].productId`: Product ID
- `purchasedItems[].productName`: Product Name
- `purchasedItems[].variantId`: Variant ID
- `purchasedItems[].variantName`: Variant Name
- `purchasedItems[].variantSKU`: Variant SKU
- `purchasedItems[].count`: Quantity (number)
- `purchasedItemsCount`: Purchased Items Count (number)
- `isShippingRequired`: Shipping Required (boolean)
- `paymentProcessor`: Payment Processor

### `refund_order`

**Refund an order.** Issues a refund for an existing Webflow Ecommerce order, identified by site ID and order ID. Use to reverse a customer payment. This moves money and is not idempotent — repeating it risks duplicate refund attempts, so call it once per order. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `site_id` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `order_id` | string | yes |  | Order. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `orderId`: Order ID
- `status`: Status
- `comment`: Comment
- `orderComment`: Customer Comment
- `acceptedOn`: Accepted On (datetime)
- `fulfilledOn`: Fulfilled On (datetime)
- `refundedOn`: Refunded On (datetime)
- `disputedOn`: Disputed On (datetime)
- `disputeLastStatus`: Dispute Status
- `customerPaid`: Customer Paid
- `customerPaid.value`: Amount (number)
- `customerPaid.unit`: Currency
- `customerPaid.string`: Formatted Amount
- `netAmount`: Net Amount
- `netAmount.value`: Amount (number)
- `netAmount.unit`: Currency
- `netAmount.string`: Formatted Amount
- `customerInfo`: Customer
- `customerInfo.fullName`: Full Name
- `customerInfo.email`: Email (email)
- `shippingAddress`: Shipping Address
- `shippingAddress.addressee`: Addressee
- `shippingAddress.line1`: Line 1
- `shippingAddress.line2`: Line 2
- `shippingAddress.city`: City
- `shippingAddress.state`: State
- `shippingAddress.country`: Country
- `shippingAddress.postalCode`: Postal Code
- `shippingProvider`: Shipping Provider
- `shippingTracking`: Tracking Number
- `shippingTrackingURL`: Tracking URL (url)
- `purchasedItems`: Purchased Items
- `purchasedItems[].productId`: Product ID
- `purchasedItems[].productName`: Product Name
- `purchasedItems[].variantId`: Variant ID
- `purchasedItems[].variantName`: Variant Name
- `purchasedItems[].variantSKU`: Variant SKU
- `purchasedItems[].count`: Quantity (number)
- `purchasedItemsCount`: Purchased Items Count (number)
- `isShippingRequired`: Shipping Required (boolean)
- `paymentProcessor`: Payment Processor

### `find_order`

**Find an order.** Retrieves a single Webflow Ecommerce order by its site ID and order ID. Use to look up order details before fulfilling, refunding, or unfulfilling it. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `site_id` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `order_id` | string | yes |  | Order. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `orderId`: Order ID
- `status`: Status
- `comment`: Comment
- `orderComment`: Customer Comment
- `acceptedOn`: Accepted On (datetime)
- `fulfilledOn`: Fulfilled On (datetime)
- `refundedOn`: Refunded On (datetime)
- `disputedOn`: Disputed On (datetime)
- `disputeLastStatus`: Dispute Status
- `customerPaid`: Customer Paid
- `customerPaid.value`: Amount (number)
- `customerPaid.unit`: Currency
- `customerPaid.string`: Formatted Amount
- `netAmount`: Net Amount
- `netAmount.value`: Amount (number)
- `netAmount.unit`: Currency
- `netAmount.string`: Formatted Amount
- `customerInfo`: Customer
- `customerInfo.fullName`: Full Name
- `customerInfo.email`: Email (email)
- `shippingAddress`: Shipping Address
- `shippingAddress.addressee`: Addressee
- `shippingAddress.line1`: Line 1
- `shippingAddress.line2`: Line 2
- `shippingAddress.city`: City
- `shippingAddress.state`: State
- `shippingAddress.country`: Country
- `shippingAddress.postalCode`: Postal Code
- `shippingProvider`: Shipping Provider
- `shippingTracking`: Tracking Number
- `shippingTrackingURL`: Tracking URL (url)
- `purchasedItems`: Purchased Items
- `purchasedItems[].productId`: Product ID
- `purchasedItems[].productName`: Product Name
- `purchasedItems[].variantId`: Variant ID
- `purchasedItems[].variantName`: Variant Name
- `purchasedItems[].variantSKU`: Variant SKU
- `purchasedItems[].count`: Quantity (number)
- `purchasedItemsCount`: Purchased Items Count (number)
- `isShippingRequired`: Shipping Required (boolean)
- `paymentProcessor`: Payment Processor

### `publish_collection_item`

**Publish a Collection Item.** Publishes a Webflow CMS collection item live, identified by collection ID and item ID, so its current content goes to the live site. Use after creating or updating a draft item to make it public. Idempotent: re-publishing the same item again leaves it published. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `site_id` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `collection_id` | string | yes |  | Collection. A value the product loads from the provider, such as an id; write the value itself. |
| `collection_item_id` | string | yes |  | Collection Item. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `publishedItemIds`: Published Item IDs
- `errors`: Errors

### `list_sites`

**List Sites.** Lists all Webflow sites accessible to the authenticated account, returning their IDs and metadata. Use to discover a site ID needed by other actions (collections, orders, form-submission trigger). Read-only and idempotent; takes no input. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `[].id`: Site ID
- `[].workspaceId`: Workspace ID
- `[].displayName`: Name
- `[].shortName`: Short Name
- `[].previewUrl`: Preview Image (image)
- `[].timeZone`: Time Zone
- `[].createdOn`: Created On (datetime)
- `[].lastUpdated`: Last Updated (datetime)
- `[].lastPublished`: Last Published (datetime)
- `[].fullSiteCompiledAt`: Last Full Compile (datetime)
- `[].parentFolderId`: Parent Folder ID
- `[].customDomains`: Custom Domains
- `[].locales`: Locales
- `[].locales.primary`: Primary Locale
- `[].locales.primary.id`: Locale ID
- `[].locales.primary.cmsLocaleId`: CMS Locale ID
- `[].locales.primary.enabled`: Enabled (boolean)
- `[].locales.primary.displayName`: Name
- `[].locales.primary.displayImageId`: Display Image ID
- `[].locales.primary.redirect`: Redirect (boolean)
- `[].locales.primary.subdirectory`: Subdirectory
- `[].locales.primary.tag`: Language Tag
- `[].locales.secondary`: Secondary Locales
- `[].dataCollectionEnabled`: Data Collection Enabled (boolean)
- `[].dataCollectionType`: Data Collection Type

### `list_collections`

**List Collections.** Lists all CMS collections within a given Webflow site, identified by site ID, returning their IDs and metadata. Use to discover a collection ID before reading, creating, or updating collection items. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `site_id` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `[].id`: Collection ID
- `[].displayName`: Name
- `[].singularName`: Singular Name
- `[].slug`: Slug
- `[].createdOn`: Created On (datetime)
- `[].lastUpdated`: Last Updated (datetime)

### `webflow_get_authorized_user`

**Get Authorized User.** Returns the id, email and name of the Webflow user who authorized this connection. Use it to confirm which account the connection acts as. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: User ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name

### `webflow_get_token_info`

**Get Token Info.** Returns what this connection is authorized for: its scopes, the workspace and site ids it can reach, and the app it belongs to. Use it to check access before calling site or workspace actions. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `authorization`: Authorization
- `authorization.id`: Authorization ID
- `authorization.createdOn`: Created On (datetime)
- `authorization.lastUsed`: Last Used (datetime)
- `authorization.grantType`: Grant Type
- `authorization.rateLimit`: Rate Limit Per Minute (number)
- `authorization.scope`: Scopes
- `authorization.authorizedTo`: Authorized To
- `authorization.authorizedTo.siteIds`: Site IDs
- `authorization.authorizedTo.workspaceIds`: Workspace IDs
- `authorization.authorizedTo.userIds`: User IDs
- `application`: Application
- `application.id`: Application ID
- `application.description`: Description
- `application.homepage`: Homepage (url)
- `application.displayName`: Name

### `webflow_delete_google_tag`

**Delete Google Tag.** Permanently removes one Google Tag ID from a site and renumbers the order of the rest. Get the tag id from List Google Tags and the site id from List Sites. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `tagId` | string | yes |  | Tag ID. Google Tag ID to remove, e.g. "G-1234567890". Use List Google Tags to find it. |

Output fields:

- `success`: Success (boolean)
- `siteId`: Site ID
- `tagId`: Tag ID

### `webflow_delete_google_tags`

**Delete All Google Tags.** Permanently removes every Google Tag ID from a site. To remove a single tag use Delete Google Tag. Get the site id from List Sites. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |

Output fields:

- `success`: Success (boolean)
- `siteId`: Site ID

### `webflow_get_site`

**Get Site.** Returns one site's details: name, short name, preview URL, time zone, locales, custom domains and last publish time. Get the site id from List Sites. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |

Output fields:

- `id`: Site ID
- `workspaceId`: Workspace ID
- `displayName`: Name
- `shortName`: Short Name
- `previewUrl`: Preview Image (image)
- `timeZone`: Time Zone
- `createdOn`: Created On (datetime)
- `lastUpdated`: Last Updated (datetime)
- `lastPublished`: Last Published (datetime)
- `fullSiteCompiledAt`: Last Full Compile (datetime)
- `parentFolderId`: Parent Folder ID
- `customDomains`: Custom Domains
- `locales`: Locales
- `locales.primary`: Primary Locale
- `locales.primary.id`: Locale ID
- `locales.primary.cmsLocaleId`: CMS Locale ID
- `locales.primary.enabled`: Enabled (boolean)
- `locales.primary.displayName`: Name
- `locales.primary.displayImageId`: Display Image ID
- `locales.primary.redirect`: Redirect (boolean)
- `locales.primary.subdirectory`: Subdirectory
- `locales.primary.tag`: Language Tag
- `locales.secondary`: Secondary Locales
- `dataCollectionEnabled`: Data Collection Enabled (boolean)
- `dataCollectionType`: Data Collection Type
- `googleTagIds`: Google Tag IDs

### `webflow_list_custom_domains`

**List Custom Domains.** Lists the custom domains attached to a site, with each domain's id, URL and last publish time. Use the ids with Publish Site to publish to specific domains. Get the site id from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |

Output fields:

- `customDomains`: Custom Domains

### `webflow_list_google_tags`

**List Google Tags.** Lists the Google Tag IDs (G-, GT-, AW-, DC-) configured on a site, with each tag's display name and order. Get the site id from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |

Output fields:

- `googleTagIds`: Google Tags
- `googleTagIds[].tagId`: Tag ID
- `googleTagIds[].displayName`: Name
- `googleTagIds[].order`: Order (number)

### `webflow_list_sites`

**List Sites.** Lists every Webflow site this connection can access, with each site's id, name, domains and locales. Start here to get the site id other actions need. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `sites`: Sites
- `sites[].id`: Site ID
- `sites[].workspaceId`: Workspace ID
- `sites[].displayName`: Name
- `sites[].shortName`: Short Name
- `sites[].previewUrl`: Preview Image (image)
- `sites[].timeZone`: Time Zone
- `sites[].createdOn`: Created On (datetime)
- `sites[].lastUpdated`: Last Updated (datetime)
- `sites[].lastPublished`: Last Published (datetime)
- `sites[].fullSiteCompiledAt`: Last Full Compile (datetime)
- `sites[].parentFolderId`: Parent Folder ID
- `sites[].customDomains`: Custom Domains
- `sites[].locales`: Locales
- `sites[].locales.primary`: Primary Locale
- `sites[].locales.primary.id`: Locale ID
- `sites[].locales.primary.cmsLocaleId`: CMS Locale ID
- `sites[].locales.primary.enabled`: Enabled (boolean)
- `sites[].locales.primary.displayName`: Name
- `sites[].locales.primary.displayImageId`: Display Image ID
- `sites[].locales.primary.redirect`: Redirect (boolean)
- `sites[].locales.primary.subdirectory`: Subdirectory
- `sites[].locales.primary.tag`: Language Tag
- `sites[].locales.secondary`: Secondary Locales
- `sites[].dataCollectionEnabled`: Data Collection Enabled (boolean)
- `sites[].dataCollectionType`: Data Collection Type

### `webflow_publish_site`

**Publish Site.** Publishes the current version of a site live, to its webflow.io subdomain and/or the custom domains given (ids from List Custom Domains). Set Page ID to publish one page only. At least one target is required. Webflow allows one publish per minute per site. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `publishToWebflowSubdomain` | string | no |  | Publish to webflow.io Subdomain. Whether to publish to the site's webflow.io subdomain. One of `"true"`, `"false"`. |
| `customDomainIds` | array | no |  | Custom Domain IDs. Ids of the custom domains to publish to. Use List Custom Domains to find them. |
| `pageId` | string | no |  | Page ID. Publish only this page. Use List Pages to find it. Leave empty to publish the whole site. |

Output fields:

- `customDomains`: Custom Domains
- `publishToWebflowSubdomain`: Published To Webflow Subdomain (boolean)
- `publishTaskId`: Publish Task ID
- `publishScope`: Publish Scope

### `webflow_upsert_google_tags`

**Add or Update Google Tags.** Adds the given Google Tag IDs to a site or updates their display name and order; tags not listed are kept. Use Delete Google Tag to remove one. Accepts G-, GT-, AW- and DC- ids, not UA-; a site holds at most 25 tags. Get the site id from List Sites. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `googleTagIds` | array | yes |  | Google Tags. Tags to add or update. Each item: { `tagId`, `displayName`, `order`? }. |

Output fields:

- `googleTagIds`: Google Tags
- `googleTagIds[].tagId`: Tag ID
- `googleTagIds[].displayName`: Name
- `googleTagIds[].order`: Order (number)

### `webflow_create_collection_field`

**Create Collection Field.** Adds one custom field to a CMS collection. Option fields need Options; Reference and MultiReference fields need Referenced Collection ID. To add several fields at once, pass them to Create Collection instead. Get the collection id from List Collections. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `type` | string | yes |  | Type. Field type. One of `"Color"`, `"DateTime"`, `"Email"`, `"File"`, `"Image"`, `"Link"`, `"MultiImage"`, `"MultiReference"`, `"Number"`, `"Option"`, `"Phone"`, `"PlainText"`, `"Reference"`, `"RichText"`, `"Switch"`, `"VideoLink"`. |
| `displayName` | string | yes |  | Name. Name of the field, e.g. "Post Body". |
| `isRequired` | string | no |  | Required. Whether items must have a value for this field. One of `"true"`, `"false"`. |
| `helpText` | string | no |  | Help Text. Hint shown to whoever fills in the field. |
| `options` | array | no |  | Options. Choice names for an Option field, e.g. ["Feature", "News"]. Only for type Option. |
| `referencedCollectionId` | string | no |  | Referenced Collection ID. Collection the field points to. Only for type Reference or MultiReference. Use List Collections to find it. |

Output fields:

- `id`: Field ID
- `isEditable`: Editable (boolean)
- `isRequired`: Required (boolean)
- `type`: Field Type
- `slug`: Slug
- `displayName`: Name
- `helpText`: Help Text
- `validations`: Validations

### `webflow_create_collection`

**Create Collection.** Creates a CMS collection on a site, optionally with its custom fields. Webflow adds the Name and Slug fields itself. Add more fields later with Create Collection Field. Collection names must be unique on the site. Get the site id from List Sites. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `displayName` | string | yes |  | Name. Plural name of the collection, e.g. "Blog Posts". Must be unique on the site. |
| `singularName` | string | yes |  | Singular Name. Name of one item, e.g. "Blog Post". |
| `slug` | string | no |  | Slug. URL part for the collection, e.g. "blog-posts". Webflow derives it from the name when empty. |
| `fields` | JSON | no |  | Fields. Custom fields as a JSON array, each {"type", "displayName", "isRequired"?, "helpText"?}. type is one of Color, DateTime, Email, File, Image, Link, MultiImage, Number, Phone, PlainText, RichText, Switch, VideoLink; Option needs "metadata": {"options": [{"name": "..."}]}; Reference and MultiReference… |

Output fields:

- `id`: Collection ID
- `displayName`: Name
- `singularName`: Singular Name
- `slug`: Slug
- `createdOn`: Created On (datetime)
- `lastUpdated`: Last Updated (datetime)
- `fields`: Fields
- `fields[].id`: Field ID
- `fields[].isEditable`: Editable (boolean)
- `fields[].isRequired`: Required (boolean)
- `fields[].type`: Field Type
- `fields[].slug`: Slug
- `fields[].displayName`: Name
- `fields[].helpText`: Help Text
- `fields[].validations`: Validations
- `fields[].validations.maxLength`: Maximum Length (number)
- `fields[].validations.pattern`: Pattern
- `fields[].validations.messages`: Validation Messages
- `fields[].validations.messages.pattern`: Pattern Message
- `fields[].validations.messages.maxLength`: Maximum Length Message
- `fields[].validations.format`: Format
- `fields[].validations.allowNegative`: Allow Negative (boolean)
- `fields[].validations.precision`: Precision (number)
- `fields[].validations.options`: Options
- `fields[].validations.options[].name`: Name
- `fields[].validations.options[].id`: Option ID
- `fieldGroups`: Field Groups

### `webflow_delete_collection_field`

**Delete Collection Field.** Permanently deletes a custom field and its values on every item of the collection; there is no undo. Webflow's own Name and Slug fields cannot be deleted. Get the collection id from List Collections and the field id from Get Collection. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `fieldId` | string | yes |  | Field ID. Field to delete. Use Get Collection to find it. |

Output fields:

- `success`: Success (boolean)
- `collectionId`: Collection ID
- `fieldId`: Field ID

### `webflow_delete_collection`

**Delete Collection.** Permanently deletes a CMS collection together with all of its items and fields; there is no undo. Get the collection id from List Collections. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |

Output fields:

- `success`: Success (boolean)
- `collectionId`: Collection ID

### `webflow_get_collection`

**Get Collection.** Returns one CMS collection's name, slug, field groups and every field with its id, slug, type, required flag and validations (Option choices, Reference target). Read it before writing items to learn the field slugs. Get the collection id from List Collections. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |

Output fields:

- `id`: Collection ID
- `displayName`: Name
- `singularName`: Singular Name
- `slug`: Slug
- `createdOn`: Created On (datetime)
- `lastUpdated`: Last Updated (datetime)
- `fields`: Fields
- `fields[].id`: Field ID
- `fields[].isEditable`: Editable (boolean)
- `fields[].isRequired`: Required (boolean)
- `fields[].type`: Field Type
- `fields[].slug`: Slug
- `fields[].displayName`: Name
- `fields[].helpText`: Help Text
- `fields[].validations`: Validations
- `fields[].validations.maxLength`: Maximum Length (number)
- `fields[].validations.pattern`: Pattern
- `fields[].validations.messages`: Validation Messages
- `fields[].validations.messages.pattern`: Pattern Message
- `fields[].validations.messages.maxLength`: Maximum Length Message
- `fields[].validations.format`: Format
- `fields[].validations.allowNegative`: Allow Negative (boolean)
- `fields[].validations.precision`: Precision (number)
- `fields[].validations.options`: Options
- `fields[].validations.options[].name`: Name
- `fields[].validations.options[].id`: Option ID
- `fieldGroups`: Field Groups

### `webflow_list_collections`

**List Collections.** Lists the CMS collections of a site with each collection's id, name and slug. Use Get Collection for a collection's fields. Get the site id from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |

Output fields:

- `collections`: Collections
- `collections[].id`: Collection ID
- `collections[].displayName`: Name
- `collections[].singularName`: Singular Name
- `collections[].slug`: Slug
- `collections[].createdOn`: Created On (datetime)
- `collections[].lastUpdated`: Last Updated (datetime)

### `webflow_update_collection_field`

**Update Collection Field.** Changes a custom field's name, help text or required flag; only the values given are changed and the type cannot change. Get the collection id from List Collections and the field id from Get Collection. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `fieldId` | string | yes |  | Field ID. Field to update. Use Get Collection to find it. |
| `displayName` | string | no |  | Name. New name of the field. |
| `helpText` | string | no |  | Help Text. New hint shown to whoever fills in the field. |
| `isRequired` | string | no |  | Required. Whether items must have a value for this field. One of `"true"`, `"false"`. |

Output fields:

- `id`: Field ID
- `isEditable`: Editable (boolean)
- `isRequired`: Required (boolean)
- `type`: Field Type
- `slug`: Slug
- `displayName`: Name
- `helpText`: Help Text
- `validations`: Validations

### `webflow_update_collection`

**Update Collection.** Changes a CMS collection's name, singular name, slug or field groups; only the values given are changed. Field Groups replaces all existing groups. To change fields use Update Collection Field. Get the collection id from List Collections and field ids from Get Collection. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `displayName` | string | no |  | Name. New plural name of the collection, e.g. "Blog Posts". |
| `singularName` | string | no |  | Singular Name. New name of one item, e.g. "Blog Post". |
| `slug` | string | no |  | Slug. New URL part for the collection, e.g. "blog-posts". |
| `fieldGroups` | JSON | no |  | Field Groups. Replaces all field groups. JSON array, each {"displayName", "fieldIds": [...], "description"?}. Names and field ids must be unique across groups; at most 50 groups. Not supported on Ecommerce collections. |

Output fields:

- `id`: Collection ID
- `displayName`: Name
- `singularName`: Singular Name
- `slug`: Slug
- `createdOn`: Created On (datetime)
- `lastUpdated`: Last Updated (datetime)
- `fields`: Fields
- `fields[].id`: Field ID
- `fields[].isEditable`: Editable (boolean)
- `fields[].isRequired`: Required (boolean)
- `fields[].type`: Field Type
- `fields[].slug`: Slug
- `fields[].displayName`: Name
- `fields[].helpText`: Help Text
- `fields[].validations`: Validations
- `fields[].validations.maxLength`: Maximum Length (number)
- `fields[].validations.pattern`: Pattern
- `fields[].validations.messages`: Validation Messages
- `fields[].validations.messages.pattern`: Pattern Message
- `fields[].validations.messages.maxLength`: Maximum Length Message
- `fieldGroups`: Field Groups

### `webflow_create_collection_item`

**Create Collection Item.** Creates one staged item in a CMS collection. Field Data is keyed by field slug (from Get Collection) and must include name and slug; Option fields take the option id, Reference fields the referenced item id, Image and File fields {"url": "..."}. New items are drafts unless isDraft is "false". The item reaches the live site with Publish Collection Items or a site publish; use Create Live Collection Item to publish at once. Get the collection id from List Collections. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `fieldData` | JSON | yes |  | Field Data. Field values keyed by field slug, e.g. {"name": "My post", "slug": "my-post", "summary": "..."}. name and slug are required. |
| `isDraft` | string | no |  | Is Draft. Webflow creates items as drafts unless this is "false". Drafts are not published with the site. One of `"true"`, `"false"`. |
| `isArchived` | string | no |  | Is Archived. Archived items are hidden from the site. Defaults to false. One of `"true"`, `"false"`. |

Output fields:

- `id`: Item ID
- `cmsLocaleId`: Locale ID
- `lastPublished`: Last Published (datetime)
- `lastUpdated`: Last Updated (datetime)
- `createdOn`: Created On (datetime)
- `isArchived`: Archived (boolean)
- `isDraft`: Draft (boolean)
- `fieldData`: Field Data (an object whose keys vary)

### `webflow_create_live_collection_item`

**Create Live Collection Item.** Creates one CMS collection item and publishes it to the live site at once. Field Data is keyed by field slug (from Get Collection) and must include name and slug; Option fields take the option id, Reference fields the referenced item id, Image and File fields {"url": "..."}. Use Create Collection Item to create a draft without publishing. A collection created since the last site publish returns 404 here until a site publish finishes (Publish Site returns before the publish is done; retry after a few seconds). Get the collection id from List Collections. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `fieldData` | JSON | yes |  | Field Data. Field values keyed by field slug, e.g. {"name": "My post", "slug": "my-post", "summary": "..."}. name and slug are required. |
| `isArchived` | string | no |  | Is Archived. Archived items are hidden from the site. Defaults to false. One of `"true"`, `"false"`. |

Output fields:

- `id`: Item ID
- `cmsLocaleId`: Locale ID
- `lastPublished`: Last Published (datetime)
- `lastUpdated`: Last Updated (datetime)
- `createdOn`: Created On (datetime)
- `isArchived`: Archived (boolean)
- `isDraft`: Draft (boolean)
- `fieldData`: Field Data (an object whose keys vary)

### `webflow_delete_collection_item`

**Delete Collection Item.** Permanently deletes one item from a CMS collection; it cannot be restored. To only take an item off the live site and keep it in the CMS, use Unpublish Live Collection Item; to delete several at once use Delete Collection Items. Get the collection id from List Collections and the item id from List Collection Items. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `itemId` | string | yes |  | Item ID. CMS collection item ID. Use List Collection Items to find it. |

Output fields:

- `success`: Success (boolean)
- `collectionId`: Collection ID
- `itemId`: Item ID

### `webflow_delete_collection_items`

**Delete Collection Items.** Permanently deletes several items of one CMS collection in one request; they cannot be restored. To only take items off the live site and keep them in the CMS, use Unpublish Live Collection Items; for one item use Delete Collection Item. Get the collection id from List Collections and the item ids from List Collection Items. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `items` | JSON | yes |  | Items. Non-empty JSON array of the items to delete, e.g. [{"id": "<item id>"}, {"id": "<item id>"}]. |

Output fields:

- `success`: Success (boolean)
- `collectionId`: Collection ID

### `webflow_get_collection_item`

**Get Collection Item.** Gets one staged item of a CMS collection by id, with its field data (keyed by field slug) and draft, archived and publish state, including unpublished changes. For the version on the live site use Get Live Collection Item. Get the collection id from List Collections and the item id from List Collection Items. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `itemId` | string | yes |  | Item ID. CMS collection item ID. Use List Collection Items to find it. |

Output fields:

- `id`: Item ID
- `cmsLocaleId`: Locale ID
- `lastPublished`: Last Published (datetime)
- `lastUpdated`: Last Updated (datetime)
- `createdOn`: Created On (datetime)
- `isArchived`: Archived (boolean)
- `isDraft`: Draft (boolean)
- `fieldData`: Field Data (an object whose keys vary)

### `webflow_get_live_collection_item`

**Get Live Collection Item.** Gets the live (published) version of one CMS collection item by id, with its field data keyed by field slug. For the staged version, including unpublished changes, use Get Collection Item. A collection created since the last site publish returns 404 here until a site publish finishes (Publish Site returns before the publish is done; retry after a few seconds). Get the collection id from List Collections and the item id from List Live Collection Items. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `itemId` | string | yes |  | Item ID. CMS collection item ID. Use List Collection Items to find it. |

Output fields:

- `id`: Item ID
- `cmsLocaleId`: Locale ID
- `lastPublished`: Last Published (datetime)
- `lastUpdated`: Last Updated (datetime)
- `createdOn`: Created On (datetime)
- `isArchived`: Archived (boolean)
- `isDraft`: Draft (boolean)
- `fieldData`: Field Data (an object whose keys vary)

### `webflow_list_collection_items`

**List Collection Items.** Lists the staged items of a CMS collection, including drafts, with each item's id, field data (keyed by field slug) and draft, archived and publish state. Filter by exact name or slug, sort, and page with limit and offset. For only what is live on the site use List Live Collection Items. Get the collection id from List Collections. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `name` | string | no |  | Name. Return only items whose name is exactly this. |
| `slug` | string | no |  | Slug. Return only the item with this slug. |
| `sortBy` | string | no |  | Sort By. Field to sort by. Defaults to the order Webflow returns. One of `"lastPublished"`, `"name"`, `"slug"`. |
| `sortOrder` | string | no |  | Sort Order. asc or desc. One of `"asc"`, `"desc"`. |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-100). Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip, for paging. Use the previous response's pagination.offset + limit. Defaults to 0. |

Output fields:

- `items`: Items
- `items[].id`: Item ID
- `items[].cmsLocaleId`: Locale ID
- `items[].lastPublished`: Last Published (datetime)
- `items[].lastUpdated`: Last Updated (datetime)
- `items[].createdOn`: Created On (datetime)
- `items[].isArchived`: Archived (boolean)
- `items[].isDraft`: Draft (boolean)
- `items[].fieldData`: Field Data (an object whose keys vary)
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_list_live_collection_items`

**List Live Collection Items.** Lists the live (published) items of a CMS collection with each item's id and published field data (keyed by field slug); drafts and unpublished changes are left out. Filter by exact name or slug, sort, and page with limit and offset. For the staged items, including drafts, use List Collection Items. A collection created since the last site publish returns 404 here until a site publish finishes (Publish Site returns before the publish is done; retry after a few seconds). Get the collection id from List Collections. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `name` | string | no |  | Name. Return only items whose name is exactly this. |
| `slug` | string | no |  | Slug. Return only the item with this slug. |
| `sortBy` | string | no |  | Sort By. Field to sort by. Defaults to the order Webflow returns. One of `"lastPublished"`, `"name"`, `"slug"`. |
| `sortOrder` | string | no |  | Sort Order. asc or desc. One of `"asc"`, `"desc"`. |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-100). Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip, for paging. Use the previous response's pagination.offset + limit. Defaults to 0. |

Output fields:

- `items`: Items
- `items[].id`: Item ID
- `items[].cmsLocaleId`: Locale ID
- `items[].lastPublished`: Last Published (datetime)
- `items[].lastUpdated`: Last Updated (datetime)
- `items[].createdOn`: Created On (datetime)
- `items[].isArchived`: Archived (boolean)
- `items[].isDraft`: Draft (boolean)
- `items[].fieldData`: Field Data (an object whose keys vary)
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_publish_collection_items`

**Publish Collection Items.** Publishes the staged version of one or more items of a CMS collection to the live site, without publishing the rest of the site. The response lists the published item ids and any per-item errors. A collection created since the last site publish returns 404 here until a site publish finishes (Publish Site returns before the publish is done; retry after a few seconds). Get the collection id from List Collections and the item ids from List Collection Items or Create Collection Item. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `itemIds` | array | yes |  | Item IDs. IDs of the items to publish, all from this collection. |

Output fields:

- `publishedItemIds`: Published Item IDs
- `errors`: Errors

### `webflow_unpublish_live_collection_item`

**Unpublish Live Collection Item.** Removes one published item from the live site; the item stays in the CMS and can be published again with Publish Collection Items. Use Unpublish Live Collection Items for several at once, or Delete Collection Item to remove it for good. A collection created since the last site publish returns 404 here until a site publish finishes (Publish Site returns before the publish is done; retry after a few seconds). Get the collection id from List Collections and the item id from List Live Collection Items. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `itemId` | string | yes |  | Item ID. CMS collection item ID. Use List Collection Items to find it. |

Output fields:

- `success`: Success (boolean)
- `collectionId`: Collection ID
- `itemId`: Item ID

### `webflow_unpublish_live_collection_items`

**Unpublish Live Collection Items.** Removes several published items of one CMS collection from the live site in one request; the items stay in the CMS and can be published again with Publish Collection Items. Use Delete Collection Items to remove them for good, or Unpublish Live Collection Item for one item. A collection created since the last site publish returns 404 here until a site publish finishes (Publish Site returns before the publish is done; retry after a few seconds). Get the collection id from List Collections and the item ids from List Live Collection Items. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `items` | JSON | yes |  | Items. Non-empty JSON array of the items to unpublish, e.g. [{"id": "<item id>"}, {"id": "<item id>"}]. |

Output fields:

- `success`: Success (boolean)
- `collectionId`: Collection ID

### `webflow_update_collection_item`

**Update Collection Item.** Updates the staged version of one CMS collection item: only the fields in Field Data (keyed by field slug) and the flags you set change. Changes reach the live site after Publish Collection Items or a site publish; use Update Live Collection Item to change and publish at once. Set at least one of Field Data, Is Draft or Is Archived. Get the collection id from List Collections and the item id from List Collection Items. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `itemId` | string | yes |  | Item ID. CMS collection item ID. Use List Collection Items to find it. |
| `fieldData` | JSON | no |  | Field Data. Only the field values to change, keyed by field slug, e.g. {"summary": "..."}. Option fields take the option id, Reference fields the referenced item id, Image and File fields {"url": "..."}. |
| `isDraft` | string | no |  | Is Draft. "true" holds the changes back from publishing; it never unpublishes a live item. One of `"true"`, `"false"`. |
| `isArchived` | string | no |  | Is Archived. Archived items are hidden from the site. One of `"true"`, `"false"`. |

Output fields:

- `id`: Item ID
- `cmsLocaleId`: Locale ID
- `lastPublished`: Last Published (datetime)
- `lastUpdated`: Last Updated (datetime)
- `createdOn`: Created On (datetime)
- `isArchived`: Archived (boolean)
- `isDraft`: Draft (boolean)
- `fieldData`: Field Data (an object whose keys vary)

### `webflow_update_collection_items`

**Update Collection Items.** Updates the staged version of several items of one CMS collection in one request; each entry changes only the fields and flags it carries. Changes reach the live site after Publish Collection Items or a site publish; use Update Live Collection Items to change and publish at once, or Update Collection Item for a single item. Get the collection id from List Collections and the item ids from List Collection Items. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `items` | JSON | yes |  | Items. Non-empty JSON array, one entry per item: {"id": "<item id>", "fieldData": {<field slug>: <value>}, "isDraft": false, "isArchived": false}. Only id is required; fieldData holds only the fields to change. |

Output fields:

- `items`: Items
- `items[].id`: Item ID
- `items[].cmsLocaleId`: Locale ID
- `items[].lastPublished`: Last Published (datetime)
- `items[].lastUpdated`: Last Updated (datetime)
- `items[].createdOn`: Created On (datetime)
- `items[].isArchived`: Archived (boolean)
- `items[].isDraft`: Draft (boolean)
- `items[].fieldData`: Field Data (an object whose keys vary)

### `webflow_update_live_collection_item`

**Update Live Collection Item.** Updates one CMS collection item and publishes the change to the live site at once: only the fields in Field Data (keyed by field slug) and the flags you set change. Use Update Collection Item to change the staged version without publishing. Set at least one of Field Data, Is Draft or Is Archived. A collection created since the last site publish returns 404 here until a site publish finishes (Publish Site returns before the publish is done; retry after a few seconds). Get the collection id from List Collections and the item id from List Live Collection Items. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `itemId` | string | yes |  | Item ID. CMS collection item ID. Use List Collection Items to find it. |
| `fieldData` | JSON | no |  | Field Data. Only the field values to change, keyed by field slug, e.g. {"summary": "..."}. Option fields take the option id, Reference fields the referenced item id, Image and File fields {"url": "..."}. |
| `isDraft` | string | no |  | Is Draft. Sets the item's draft state. One of `"true"`, `"false"`. |
| `isArchived` | string | no |  | Is Archived. Archived items are hidden from the site. One of `"true"`, `"false"`. |

Output fields:

- `id`: Item ID
- `cmsLocaleId`: Locale ID
- `lastPublished`: Last Published (datetime)
- `lastUpdated`: Last Updated (datetime)
- `createdOn`: Created On (datetime)
- `isArchived`: Archived (boolean)
- `isDraft`: Draft (boolean)
- `fieldData`: Field Data (an object whose keys vary)

### `webflow_update_live_collection_items`

**Update Live Collection Items.** Updates several items of one CMS collection and publishes the changes to the live site in one request; each entry changes only the fields and flags it carries. Use Update Collection Items to change the staged versions without publishing, or Update Live Collection Item for a single item. A collection created since the last site publish returns 404 here until a site publish finishes (Publish Site returns before the publish is done; retry after a few seconds). Get the collection id from List Collections and the item ids from List Live Collection Items. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. CMS collection ID. Use List Collections to find it. |
| `items` | JSON | yes |  | Items. Non-empty JSON array, one entry per item: {"id": "<item id>", "fieldData": {<field slug>: <value>}, "isArchived": false}. Only id is required; fieldData holds only the fields to change. |

Output fields:

- `items`: Items
- `items[].id`: Item ID
- `items[].cmsLocaleId`: Locale ID
- `items[].lastPublished`: Last Published (datetime)
- `items[].lastUpdated`: Last Updated (datetime)
- `items[].createdOn`: Created On (datetime)
- `items[].isArchived`: Archived (boolean)
- `items[].isDraft`: Draft (boolean)
- `items[].fieldData`: Field Data (an object whose keys vary)

### `webflow_create_comment_reply`

**Create Comment Reply.** Adds a reply to a Designer comment thread; each call adds another reply. Mention a user with [[userId]] in the content. Get the site id from List Sites and the thread id from List Comment Threads. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `commentThreadId` | string | yes |  | Comment Thread ID. Comment thread ID. Use List Comment Threads to find it. |
| `content` | string | yes |  | Content. Reply text, up to 2040 characters. To @mention a user, include their user ID as [[userId]]. |

Output fields:

- `id`: Reply ID
- `commentId`: Thread ID
- `siteId`: Site ID
- `pageId`: Page ID
- `localeId`: Locale ID
- `elementId`: Element ID
- `objectId`: Object ID
- `objectType`: Object Type
- `itemId`: Item ID
- `breakpoint`: Breakpoint
- `url`: Comment URL (url)
- `content`: Content
- `isResolved`: Resolved (boolean)
- `author`: Author
- `author.userId`: User ID
- `author.name`: Name
- `author.email`: Email (email)
- `author.verified`: Verified (boolean)
- `mentionedUsers`: Mentioned Users
- `createdOn`: Created On (datetime)
- `lastUpdated`: Last Updated (datetime)

### `webflow_get_comment_thread`

**Get Comment Thread.** Gets one Designer comment thread by id, with its page, content, author and resolved state. Use List Comment Replies for the replies. Get the site id from List Sites and the thread id from List Comment Threads. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `commentThreadId` | string | yes |  | Comment Thread ID. Comment thread ID. Use List Comment Threads to find it. |
| `localeId` | string | no |  | Locale ID. Locale ID to read the thread in. Leave empty for the primary locale. |

Output fields:

- `id`: Thread ID
- `siteId`: Site ID
- `pageId`: Page ID
- `localeId`: Locale ID
- `elementId`: Element ID
- `objectId`: Object ID
- `objectType`: Object Type
- `itemId`: Item ID
- `breakpoint`: Breakpoint
- `url`: Comment URL (url)
- `content`: Content
- `isResolved`: Resolved (boolean)
- `author`: Author
- `author.userId`: User ID
- `author.name`: Name
- `author.email`: Email (email)
- `author.verified`: Verified (boolean)
- `mentionedUsers`: Mentioned Users
- `createdOn`: Created On (datetime)
- `lastUpdated`: Last Updated (datetime)

### `webflow_list_comment_replies`

**List Comment Replies.** Lists the replies in a Designer comment thread with each reply's id, content, author and timestamps. Pages with limit and offset. Get the site id from List Sites and the thread id from List Comment Threads. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `commentThreadId` | string | yes |  | Comment Thread ID. Comment thread ID. Use List Comment Threads to find it. |
| `localeId` | string | no |  | Locale ID. Locale ID to read the replies in. Leave empty for the primary locale. |
| `sortBy` | string | no |  | Sort By. Field to sort by. Needs Sort Order. One of `"createdOn"`, `"lastUpdated"`. |
| `sortOrder` | string | no |  | Sort Order. Sort direction. One of `"asc"`, `"desc"`. |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-100). Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip, for paging. Use the previous response's pagination.offset + limit. Defaults to 0. |

Output fields:

- `comments`: Replies
- `comments[].id`: Reply ID
- `comments[].commentId`: Thread ID
- `comments[].siteId`: Site ID
- `comments[].pageId`: Page ID
- `comments[].localeId`: Locale ID
- `comments[].elementId`: Element ID
- `comments[].objectId`: Object ID
- `comments[].objectType`: Object Type
- `comments[].itemId`: Item ID
- `comments[].breakpoint`: Breakpoint
- `comments[].url`: Comment URL (url)
- `comments[].content`: Content
- `comments[].isResolved`: Resolved (boolean)
- `comments[].author`: Author
- `comments[].author.userId`: User ID
- `comments[].author.name`: Name
- `comments[].author.email`: Email (email)
- `comments[].author.verified`: Verified (boolean)
- `comments[].mentionedUsers`: Mentioned Users
- `comments[].createdOn`: Created On (datetime)
- `comments[].lastUpdated`: Last Updated (datetime)
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_list_comment_threads`

**List Comment Threads.** Lists the Designer comment threads on a site with each thread's id, page, content and resolved state. Pages with limit and offset. Get the site id from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-100). Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip, for paging. Use the previous response's pagination.offset + limit. Defaults to 0. |

Output fields:

- `comments`: Comment Threads
- `comments[].id`: Thread ID
- `comments[].siteId`: Site ID
- `comments[].pageId`: Page ID
- `comments[].localeId`: Locale ID
- `comments[].elementId`: Element ID
- `comments[].objectId`: Object ID
- `comments[].objectType`: Object Type
- `comments[].itemId`: Item ID
- `comments[].breakpoint`: Breakpoint
- `comments[].url`: Comment URL (url)
- `comments[].content`: Content
- `comments[].isResolved`: Resolved (boolean)
- `comments[].author`: Author
- `comments[].author.userId`: User ID
- `comments[].author.name`: Name
- `comments[].author.email`: Email (email)
- `comments[].author.verified`: Verified (boolean)
- `comments[].mentionedUsers`: Mentioned Users
- `comments[].createdOn`: Created On (datetime)
- `comments[].lastUpdated`: Last Updated (datetime)
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_resolve_comment_thread`

**Resolve Comment Thread.** Sets a Designer comment thread to resolved ("true") or reopens it ("false"). Get the site id from List Sites and the thread id from List Comment Threads. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `commentThreadId` | string | yes |  | Comment Thread ID. Comment thread ID. Use List Comment Threads to find it. |
| `resolved` | string | yes |  | Resolved. "true" resolves the thread, "false" reopens it. One of `"true"`, `"false"`. |

Output fields:

- `id`: Thread ID
- `siteId`: Site ID
- `pageId`: Page ID
- `localeId`: Locale ID
- `elementId`: Element ID
- `objectId`: Object ID
- `objectType`: Object Type
- `itemId`: Item ID
- `breakpoint`: Breakpoint
- `url`: Comment URL (url)
- `content`: Content
- `isResolved`: Resolved (boolean)
- `author`: Author
- `author.userId`: User ID
- `author.name`: Name
- `author.email`: Email (email)
- `author.verified`: Verified (boolean)
- `mentionedUsers`: Mentioned Users
- `createdOn`: Created On (datetime)
- `lastUpdated`: Last Updated (datetime)

### `webflow_get_page_content`

**Get Page Content.** Gets a static page's content as nodes (text, images, component instances, form elements) with their ids. Pages with limit and offset. Use Get Page for title, slug and SEO. Get the page id from List Pages. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Page ID. Use List Pages to find it. |
| `localeId` | string | no |  | Locale ID. Locale ID to read. Leave empty for the primary locale. |
| `translatable` | string | no |  | Translatable Into Locale ID. Secondary locale ID you are translating into. Returns only content not excluded from translation for that locale. |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-100). Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip, for paging. Use the previous response's pagination.offset + limit. Defaults to 0. |

Output fields:

- `pageId`: Page ID
- `branchId`: Branch ID
- `nodes`: Nodes
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)
- `lastUpdated`: Last Updated (datetime)

### `webflow_get_page`

**Get Page.** Gets one page's metadata: title, slug, parent folder, SEO and Open Graph settings, draft and archived state. Use Get Page Content for its text nodes. Get the page id from List Pages. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Page ID. Use List Pages to find it. |
| `localeId` | string | no |  | Locale ID. Locale ID to read. Leave empty for the primary locale. |
| `translatable` | string | no |  | Translatable Into Locale ID. Secondary locale ID you are translating into. Returns only content not excluded from translation for that locale. |

Output fields:

- `id`: Page ID
- `siteId`: Site ID
- `parentId`: Parent Page ID
- `collectionId`: Collection ID
- `title`: Title
- `slug`: Slug
- `createdOn`: Created On (datetime)
- `lastUpdated`: Last Updated (datetime)
- `archived`: Archived (boolean)
- `draft`: Draft (boolean)
- `shouldPublish`: Should Publish (boolean)
- `canBranch`: Can Branch (boolean)
- `isBranch`: Is Branch (boolean)
- `branchId`: Branch ID
- `seo`: SEO
- `seo.title`: SEO Title
- `seo.description`: SEO Description
- `openGraph`: Open Graph
- `openGraph.title`: Title
- `openGraph.titleCopied`: Title Copied From SEO (boolean)
- `openGraph.description`: Description
- `openGraph.descriptionCopied`: Description Copied From SEO (boolean)
- `openGraph.imageUrl`: Image URL (image)
- `openGraph.imageAssetId`: Image Asset ID
- `publishedPath`: Published Path
- `localeId`: Locale ID

### `webflow_list_pages`

**List Pages.** Lists the pages of a site with each page's id, title, slug, parent folder and draft or archived state. Pages with limit and offset. Get the site id from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-100). Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip, for paging. Use the previous response's pagination.offset + limit. Defaults to 0. |

Output fields:

- `pages`: Pages
- `pages[].id`: Page ID
- `pages[].siteId`: Site ID
- `pages[].parentId`: Parent Page ID
- `pages[].collectionId`: Collection ID
- `pages[].title`: Title
- `pages[].slug`: Slug
- `pages[].createdOn`: Created On (datetime)
- `pages[].lastUpdated`: Last Updated (datetime)
- `pages[].archived`: Archived (boolean)
- `pages[].draft`: Draft (boolean)
- `pages[].shouldPublish`: Should Publish (boolean)
- `pages[].canBranch`: Can Branch (boolean)
- `pages[].isBranch`: Is Branch (boolean)
- `pages[].branchId`: Branch ID
- `pages[].seo`: SEO
- `pages[].seo.title`: SEO Title
- `pages[].seo.description`: SEO Description
- `pages[].openGraph`: Open Graph
- `pages[].openGraph.title`: Title
- `pages[].openGraph.titleCopied`: Title Copied From SEO (boolean)
- `pages[].openGraph.description`: Description
- `pages[].openGraph.descriptionCopied`: Description Copied From SEO (boolean)
- `pages[].openGraph.imageUrl`: Image URL (image)
- `pages[].openGraph.imageAssetId`: Image Asset ID
- `pages[].publishedPath`: Published Path
- `pages[].localeId`: Locale ID
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_update_page`

**Update Page.** Updates a page's metadata (title, slug, SEO, Open Graph); only the fields given change, and at least one is required. Does not change page content or publish the site. Get the page id from List Pages. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Page ID. Use List Pages to find it. |
| `localeId` | string | no |  | Locale ID. Locale ID to update. Leave empty for the primary locale. |
| `title` | string | no |  | Title. New page title. |
| `slug` | string | no |  | Slug. New page slug. Ignored for the home page, collection template pages and utility pages. |
| `seo` | JSON | no |  | SEO. SEO fields as an object, e.g. {"title": "...", "description": "..."}. |
| `openGraph` | JSON | no |  | Open Graph. Open Graph fields as an object, e.g. {"title": "...", "description": "...", "titleCopied": false, "descriptionCopied": false}. |

Output fields:

- `id`: Page ID
- `siteId`: Site ID
- `parentId`: Parent Page ID
- `collectionId`: Collection ID
- `title`: Title
- `slug`: Slug
- `createdOn`: Created On (datetime)
- `lastUpdated`: Last Updated (datetime)
- `archived`: Archived (boolean)
- `draft`: Draft (boolean)
- `shouldPublish`: Should Publish (boolean)
- `canBranch`: Can Branch (boolean)
- `isBranch`: Is Branch (boolean)
- `branchId`: Branch ID
- `seo`: SEO
- `seo.title`: SEO Title
- `seo.description`: SEO Description
- `openGraph`: Open Graph
- `openGraph.title`: Title
- `openGraph.titleCopied`: Title Copied From SEO (boolean)
- `openGraph.description`: Description
- `openGraph.descriptionCopied`: Description Copied From SEO (boolean)
- `openGraph.imageUrl`: Image URL (image)
- `openGraph.imageAssetId`: Image Asset ID
- `publishedPath`: Published Path
- `localeId`: Locale ID

### `webflow_get_component_content`

**Get Component Content.** Gets a component's content as nodes (text, images, nested component instances) with their ids. Pages with limit and offset. Use Get Component Properties for its property defaults. Get the site id from List Sites and the component id from List Components. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `componentId` | string | yes |  | Component ID. Component ID. Use List Components to find it. |
| `localeId` | string | no |  | Locale ID. Locale ID to read. Leave empty for the primary locale. |
| `translatable` | string | no |  | Translatable Into Locale ID. Secondary locale ID you are translating into. Returns only content not excluded from translation for that locale. |
| `branchId` | string | no |  | Branch ID. Page branch ID to read from. Leave empty for the main site. |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-100). Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip, for paging. Use the previous response's pagination.offset + limit. Defaults to 0. |

Output fields:

- `componentId`: Component ID
- `nodes`: Nodes
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_get_component_properties`

**Get Component Properties.** Gets a component's properties with each property's id, type, label and default text. Pages with limit and offset. Use Get Component Content for its nodes. Get the site id from List Sites and the component id from List Components. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `componentId` | string | yes |  | Component ID. Component ID. Use List Components to find it. |
| `localeId` | string | no |  | Locale ID. Locale ID to read. Leave empty for the primary locale. |
| `translatable` | string | no |  | Translatable Into Locale ID. Secondary locale ID you are translating into. Returns only content not excluded from translation for that locale. |
| `branchId` | string | no |  | Branch ID. Page branch ID to read from. Leave empty for the main site. |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-100). Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip, for paging. Use the previous response's pagination.offset + limit. Defaults to 0. |

Output fields:

- `componentId`: Component ID
- `properties`: Properties
- `properties[].propertyId`: Property ID
- `properties[].type`: Property Type
- `properties[].label`: Label
- `properties[].text`: Text
- `properties[].text.html`: HTML (html)
- `properties[].text.text`: Plain Text
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_list_components`

**List Components.** Lists the reusable components of a site with each component's id, name and group. Pages with limit and offset. Get the site id from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-100). Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip, for paging. Use the previous response's pagination.offset + limit. Defaults to 0. |

Output fields:

- `components`: Components
- `components[].id`: Component ID
- `components[].name`: Name
- `components[].description`: Description
- `components[].group`: Group
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_delete_page_custom_code`

**Delete Page Custom Code.** Removes every script this app applied to a page. The scripts stay registered on the site and can be applied again with Upsert Page Custom Code; to remove only some scripts, use Upsert Page Custom Code without them. Get the page id from List Pages. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Page ID. Use List Pages to find it. |

Output fields:

- `success`: Success (boolean)
- `pageId`: Page ID

### `webflow_delete_site_custom_code`

**Delete Site Custom Code.** Removes every script this app applied to a site. The scripts stay registered on the site and can be applied again with Upsert Site Custom Code; to remove only some scripts, use Upsert Site Custom Code without them. Get the site id from List Sites. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |

Output fields:

- `success`: Success (boolean)
- `siteId`: Site ID

### `webflow_get_page_custom_code`

**Get Page Custom Code.** Returns the registered scripts applied to one page, with each script's id, version and location (header or footer). A 404 means no custom code is applied to the page yet. Get the page id from List Pages. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Page ID. Use List Pages to find it. |

Output fields:

- `scripts`: Scripts
- `scripts[].id`: Script ID
- `scripts[].displayName`: Name
- `scripts[].version`: Version
- `scripts[].location`: Location
- `scripts[].attributes`: Attributes
- `lastUpdated`: Last Updated (datetime)
- `createdOn`: Created On (datetime)

### `webflow_get_site_custom_code`

**Get Site Custom Code.** Returns the registered scripts applied site-wide, with each script's id, version and location (header or footer). A 404 means no custom code is applied to the site yet. Get the site id from List Sites. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |

Output fields:

- `scripts`: Scripts
- `scripts[].id`: Script ID
- `scripts[].displayName`: Name
- `scripts[].version`: Version
- `scripts[].location`: Location
- `scripts[].attributes`: Attributes
- `lastUpdated`: Last Updated (datetime)
- `createdOn`: Created On (datetime)

### `webflow_list_custom_code_blocks`

**List Custom Code Blocks.** Lists every custom code block on a site, one per site or page that has scripts applied, each with its page id (for page blocks) and scripts. Pages with limit and offset. Get the site id from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-100). Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip, for paging. Use the previous response's pagination.offset + limit. Defaults to 0. |

Output fields:

- `blocks`: Code Blocks
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_list_registered_scripts`

**List Registered Scripts.** Lists the scripts registered to a site (up to 800), with each script's id, version, display name and hosted location. Registered scripts are not live until applied with Upsert Site Custom Code or Upsert Page Custom Code. Get the site id from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |

Output fields:

- `registeredScripts`: Registered Scripts
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_register_hosted_script`

**Register Hosted Script.** Registers a script hosted at an external URL to a site and returns its id and version. Registering does not apply it: pass the id and version to Upsert Site Custom Code or Upsert Page Custom Code. For code Webflow should host, use Register Inline Script. Get the site id from List Sites. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `displayName` | string | yes |  | Display Name. Name of the script, 1-50 alphanumeric characters. |
| `version` | string | yes |  | Version. Semantic version of the script, e.g. "1.0.0". |
| `hostedLocation` | string | yes |  | Hosted Location. URL of the hosted script, e.g. "https://cdn.example.com/app.js". |
| `integrityHash` | string | yes |  | Integrity Hash. Sub-Resource Integrity hash of the script, e.g. "sha384-...". |
| `canCopy` | string | no |  | Can Copy. Whether the script is copied when the site is duplicated or transferred. Webflow defaults to No. One of `"true"`, `"false"`. |

Output fields:

- `id`: Script ID
- `canCopy`: Can Copy (boolean)
- `displayName`: Name
- `hostedLocation`: Hosted Location (url)
- `integrityHash`: Integrity Hash
- `createdOn`: Created On (datetime)
- `version`: Version

### `webflow_register_inline_script`

**Register Inline Script.** Registers JavaScript source code (up to 2000 characters) that Webflow hosts, and returns its id and version. Registering does not apply it: pass the id and version to Upsert Site Custom Code or Upsert Page Custom Code. For a script at an external URL, use Register Hosted Script. Get the site id from List Sites. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `displayName` | string | yes |  | Display Name. Name of the script, 1-50 alphanumeric characters. |
| `version` | string | yes |  | Version. Semantic version of the script, e.g. "1.0.0". |
| `sourceCode` | string | yes |  | Source Code. The JavaScript to host, without <script> tags. Up to 2000 characters. |
| `integrityHash` | string | no |  | Integrity Hash. Optional Sub-Resource Integrity hash of the script, e.g. "sha384-...". |
| `canCopy` | string | no |  | Can Copy. Whether the script is copied when the site is duplicated or transferred. Webflow defaults to No. One of `"true"`, `"false"`. |

Output fields:

- `id`: Script ID
- `canCopy`: Can Copy (boolean)
- `displayName`: Name
- `hostedLocation`: Hosted Location (url)
- `integrityHash`: Integrity Hash
- `createdOn`: Created On (datetime)
- `version`: Version

### `webflow_upsert_page_custom_code`

**Upsert Page Custom Code.** Sets the registered scripts applied to a page. The PUT replaces the whole list, so include every script that should stay applied (read them first with Get Page Custom Code); a script left out is removed. Register a script first with Register Hosted Script or Register Inline Script. Get the page id from List Pages. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Page ID. Use List Pages to find it. |
| `scripts` | JSON | yes |  | Scripts. The full list of scripts to apply, as a JSON array of {"id", "version", "location": "header" \| "footer", "attributes"?: {}}. id and version come from Register Hosted Script, Register Inline Script or List Registered Scripts. Send [] to remove all. |

Output fields:

- `scripts`: Scripts
- `scripts[].id`: Script ID
- `scripts[].displayName`: Name
- `scripts[].version`: Version
- `scripts[].location`: Location
- `scripts[].attributes`: Attributes
- `lastUpdated`: Last Updated (datetime)
- `createdOn`: Created On (datetime)

### `webflow_upsert_site_custom_code`

**Upsert Site Custom Code.** Sets the registered scripts applied to a site. The PUT replaces the whole list, so include every script that should stay applied (read them first with Get Site Custom Code); a script left out is removed. Register a script first with Register Hosted Script or Register Inline Script. Get the site id from List Sites. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `scripts` | JSON | yes |  | Scripts. The full list of scripts to apply, as a JSON array of {"id", "version", "location": "header" \| "footer", "attributes"?: {}}. id and version come from Register Hosted Script, Register Inline Script or List Registered Scripts. Send [] to remove all. |

Output fields:

- `scripts`: Scripts
- `scripts[].id`: Script ID
- `scripts[].displayName`: Name
- `scripts[].version`: Version
- `scripts[].location`: Location
- `scripts[].attributes`: Attributes
- `lastUpdated`: Last Updated (datetime)
- `createdOn`: Created On (datetime)

### `webflow_delete_asset`

**Delete Asset.** Permanently deletes an asset from the site; it cannot be restored. Get the asset id from List Assets or Upload Asset. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assetId` | string | yes |  | Asset ID. Asset ID. Use List Assets to find it. |

Output fields:

- `success`: Success (boolean)
- `assetId`: Asset ID

### `webflow_get_asset`

**Get Asset.** Returns one asset's details: file name, display name, alt text, hosted URL, size, content type, folder and image variants. Get the asset id from List Assets or Upload Asset. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assetId` | string | yes |  | Asset ID. Asset ID. Use List Assets to find it. |
| `localeId` | string | no |  | Locale ID. Locale ID to read the localized alt text for. Get Site returns the site locales. Defaults to the primary locale. |

Output fields:

- `id`: Asset ID
- `originalFileName`: Original File Name
- `displayName`: Name
- `contentType`: Content Type
- `size`: File Size (filesize)
- `siteId`: Site ID
- `createdOn`: Created On (datetime)
- `lastUpdated`: Last Updated (datetime)
- `hostedUrl`: Hosted URL (image)
- `variants`: Variants
- `altText`: Alt Text

### `webflow_list_assets`

**List Assets.** Lists the images and files uploaded to a site, with each asset's id, file name, hosted URL, size and folder. Pages with limit and offset. Get the site id from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-100). Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip, for paging. Use the previous response's pagination.offset + limit. Defaults to 0. |

Output fields:

- `assets`: Assets
- `assets[].id`: Asset ID
- `assets[].originalFileName`: Original File Name
- `assets[].displayName`: Name
- `assets[].contentType`: Content Type
- `assets[].size`: File Size (filesize)
- `assets[].siteId`: Site ID
- `assets[].createdOn`: Created On (datetime)
- `assets[].lastUpdated`: Last Updated (datetime)
- `assets[].hostedUrl`: Hosted URL (image)
- `assets[].variants`: Variants
- `assets[].altText`: Alt Text
- `assets[].folderId`: Folder ID
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_update_asset`

**Update Asset.** Sets an asset's display name and/or alt text; fields left empty keep their value. Set at least one. Alt text is per locale, the display name is not. Get the asset id from List Assets or Upload Asset. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assetId` | string | yes |  | Asset ID. Asset ID. Use List Assets to find it. |
| `displayName` | string | no |  | Display Name. New human-readable name for the asset. |
| `altText` | string | no |  | Alt Text. New alternate text describing the image. |
| `localeId` | string | no |  | Locale ID. Locale ID to set the alt text for. Get Site returns the site locales. Defaults to the primary locale. |

Output fields:

- `id`: Asset ID
- `originalFileName`: Original File Name
- `displayName`: Name
- `contentType`: Content Type
- `size`: File Size (filesize)
- `siteId`: Site ID
- `createdOn`: Created On (datetime)
- `lastUpdated`: Last Updated (datetime)
- `hostedUrl`: Hosted URL (image)
- `variants`: Variants
- `altText`: Alt Text

### `webflow_upload_asset`

**Upload Asset.** Uploads a file as a new site asset: creates the asset record, then uploads the file bytes to Webflow storage. If the upload fails the asset record still exists; the error gives its id so it can be removed with Delete Asset. Get the site id from List Sites and the folder id from List Asset Folders or Create Asset Folder. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `file` | file | yes |  | File. The file to upload. Files are not supported; an action that needs one fails. |
| `fileName` | string | no |  | File Name. File name with extension, under 100 characters, e.g. "hero.png". Defaults to the uploaded file name. |
| `parentFolder` | string | no |  | Asset Folder ID. Asset folder to put the asset in. Use List Asset Folders to find it. Defaults to the root. |

Output fields:

- `id`: Asset ID
- `contentType`: Content Type
- `parentFolder`: Parent Folder ID
- `assetUrl`: Asset URL (image)
- `hostedUrl`: Hosted URL (image)
- `originalFileName`: Original File Name
- `createdOn`: Created On (datetime)
- `lastUpdated`: Last Updated (datetime)

### `webflow_create_asset_folder`

**Create Asset Folder.** Creates an asset folder on a site, at the root or inside another folder. Upload Asset can then put files in it. Get the site id from List Sites and the parent folder id from List Asset Folders. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `displayName` | string | yes |  | Name. Name of the folder, e.g. "Blog images". |
| `parentFolder` | string | no |  | Parent Folder ID. Asset folder to create this folder in. Use List Asset Folders to find it. Defaults to the root. |

Output fields:

- `id`: Folder ID
- `displayName`: Name
- `parentFolder`: Parent Folder ID
- `assets`: Asset IDs
- `siteId`: Site ID
- `createdOn`: Created On (datetime)
- `lastUpdated`: Last Updated (datetime)

### `webflow_get_asset_folder`

**Get Asset Folder.** Returns one asset folder's name, parent folder and the ids of the assets it holds. Get the folder id from List Asset Folders or Create Asset Folder. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assetFolderId` | string | yes |  | Asset Folder ID. Asset folder ID. Use List Asset Folders to find it. |

Output fields:

- `id`: Folder ID
- `displayName`: Name
- `parentFolder`: Parent Folder ID
- `assets`: Asset IDs
- `siteId`: Site ID
- `createdOn`: Created On (datetime)
- `lastUpdated`: Last Updated (datetime)

### `webflow_list_asset_folders`

**List Asset Folders.** Lists the asset folders of a site, with each folder's id, name, parent folder and the asset ids it holds. Get the site id from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |

Output fields:

- `assetFolders`: Asset Folders
- `assetFolders[].id`: Folder ID
- `assetFolders[].displayName`: Name
- `assetFolders[].parentFolder`: Parent Folder ID
- `assetFolders[].assets`: Asset IDs
- `assetFolders[].siteId`: Site ID
- `assetFolders[].createdOn`: Created On (datetime)
- `assetFolders[].lastUpdated`: Last Updated (datetime)
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_create_custom_font`

**Create Custom Font.** Creates a custom font on a site from a font file (woff2, woff, ttf or otf): creates the font record, then uploads the file to Webflow storage. If the upload fails the font record still exists; the error gives its id so it can be removed with Delete Custom Font. Get the site id from List Sites. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `file` | file | yes |  | Font File. The font file: woff2, woff, ttf or otf. Files are not supported; an action that needs one fails. |
| `fontFamily` | string | yes |  | Font Family. CSS font-family name, e.g. "Inter". |
| `weight` | number | yes |  | Weight. CSS font-weight, 1-1000, e.g. 400 for regular or 700 for bold. |
| `italic` | string | yes |  | Italic. Whether the font is italic. One of `"true"`, `"false"`. |
| `fontDisplay` | string | yes |  | Font Display. CSS font-display value. One of `"auto"`, `"block"`, `"swap"`, `"fallback"`, `"optional"`. |

Output fields:

- `customFont`: Custom Font
- `customFont.id`: Font ID
- `customFont.fontFamily`: Font Family
- `customFont.weight`: Weight (number)
- `customFont.italic`: Italic (boolean)
- `customFont.fontDisplay`: Font Display
- `customFont.format`: File Format
- `customFont.fileName`: File Name
- `customFont.hostedUrl`: Hosted URL (url)
- `customFont.axes`: Variable Axes
- `customFont.fileHash`: File Hash
- `customFont.uploadedOn`: Uploaded On (datetime)

### `webflow_create_custom_fonts_batch`

**Create Custom Fonts (Batch).** Creates 1-25 custom fonts on a site (e.g. the Regular, Bold and Italic files of one family): registers them in one request, then uploads each file to Webflow storage. Fonts Webflow rejects come back in failed (e.g. FontLimitReached) and are not uploaded. If an upload fails the error lists which font records exist without a file, for Delete Custom Font. Get the site id from List Sites. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `fonts` | array | yes |  | Fonts. 1-25 fonts, each a file (woff2, woff, ttf or otf) with its family, weight, italic and font-display. Each item: { `file`, `fontFamily`, `weight`, `italic`, `fontDisplay` }. |

Output fields:

- `created`: Created Fonts
- `created[].id`: Font ID
- `created[].fontFamily`: Font Family
- `created[].weight`: Weight (number)
- `created[].italic`: Italic (boolean)
- `created[].fontDisplay`: Font Display
- `created[].format`: File Format
- `created[].fileName`: File Name
- `created[].hostedUrl`: Hosted URL (url)
- `created[].axes`: Variable Axes
- `created[].fileHash`: File Hash
- `created[].uploadedOn`: Uploaded On (datetime)
- `failed`: Failed

### `webflow_delete_custom_font`

**Delete Custom Font.** Permanently deletes one custom font from a site; it cannot be restored. To delete several at once, use Delete Custom Fonts Batch. Get the site id from List Sites and the font id from List Custom Fonts. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `fontId` | string | yes |  | Font ID. Custom font ID. Use List Custom Fonts to find it. |

Output fields:

- `success`: Success (boolean)
- `siteId`: Site ID
- `fontId`: Font ID

### `webflow_delete_custom_fonts_batch`

**Delete Custom Fonts (Batch).** Permanently deletes 1-100 custom fonts from a site in one request. Webflow reports each font in deleted or failed (a missing font fails with NotFound) instead of failing the whole call, so check failed and resend only those ids. Get the site id from List Sites and the font ids from List Custom Fonts. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `fontIds` | array | yes |  | Font IDs. Ids of the custom fonts to delete, 1-100. Use List Custom Fonts to find them. |

Output fields:

- `deleted`: Deleted Fonts
- `deleted[].id`: Font ID
- `failed`: Failed

### `webflow_get_custom_font`

**Get Custom Font.** Returns one custom font on a site, with its family, weight, style, font-display, variable axes and hosted URL. Get the site id from List Sites and the font id from List Custom Fonts. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `fontId` | string | yes |  | Font ID. Custom font ID. Use List Custom Fonts to find it. |

Output fields:

- `customFont`: Custom Font
- `customFont.id`: Font ID
- `customFont.fontFamily`: Font Family
- `customFont.weight`: Weight (number)
- `customFont.italic`: Italic (boolean)
- `customFont.fontDisplay`: Font Display
- `customFont.format`: File Format
- `customFont.fileName`: File Name
- `customFont.hostedUrl`: Hosted URL (url)
- `customFont.axes`: Variable Axes
- `customFont.fileHash`: File Hash
- `customFont.uploadedOn`: Uploaded On (datetime)

### `webflow_list_custom_fonts`

**List Custom Fonts.** Lists the custom fonts uploaded to a site, with each font's id, family, weight, style and hosted URL. Pages with limit and offset. Get the site id from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-100). Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip, for paging. Use the previous response's pagination.offset + limit. Defaults to 0. |

Output fields:

- `customFonts`: Custom Fonts
- `customFonts[].id`: Font ID
- `customFonts[].fontFamily`: Font Family
- `customFonts[].weight`: Weight (number)
- `customFonts[].italic`: Italic (boolean)
- `customFonts[].fontDisplay`: Font Display
- `customFonts[].format`: File Format
- `customFonts[].fileName`: File Name
- `customFonts[].hostedUrl`: Hosted URL (url)
- `customFonts[].axes`: Variable Axes
- `customFonts[].fileHash`: File Hash
- `customFonts[].uploadedOn`: Uploaded On (datetime)
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_replace_custom_font_file`

**Replace Custom Font File.** Replaces a custom font's file, keeping its id, family, weight and style: registers the new file, then uploads it to Webflow storage. Get the site id from List Sites and the font id from List Custom Fonts. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `fontId` | string | yes |  | Font ID. Custom font ID. Use List Custom Fonts to find it. |
| `file` | file | yes |  | Font File. The new font file: woff2, woff, ttf or otf. Files are not supported; an action that needs one fails. |

Output fields:

- `customFont`: Custom Font
- `customFont.id`: Font ID
- `customFont.fontFamily`: Font Family
- `customFont.weight`: Weight (number)
- `customFont.italic`: Italic (boolean)
- `customFont.fontDisplay`: Font Display
- `customFont.format`: File Format
- `customFont.fileName`: File Name
- `customFont.hostedUrl`: Hosted URL (url)
- `customFont.axes`: Variable Axes
- `customFont.fileHash`: File Hash
- `customFont.uploadedOn`: Uploaded On (datetime)

### `webflow_update_custom_font`

**Update Custom Font.** Changes a custom font's metadata; only the fields set are sent and at least one is required. The font file itself is not changed. Get the site id from List Sites and the font id from List Custom Fonts. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `fontId` | string | yes |  | Font ID. Custom font ID. Use List Custom Fonts to find it. |
| `fontFamily` | string | no |  | Font Family. CSS font-family name, 1-256 characters. Webflow strips commas. |
| `weight` | number | no |  | Weight. CSS font-weight, 1-1000, e.g. 400 for regular or 700 for bold. |
| `italic` | string | no |  | Italic. Whether the font is italic. One of `"true"`, `"false"`. |
| `fontDisplay` | string | no |  | Font Display. CSS font-display value. One of `"auto"`, `"block"`, `"swap"`, `"fallback"`, `"optional"`. |

Output fields:

- `customFont`: Custom Font
- `customFont.id`: Font ID
- `customFont.fontFamily`: Font Family
- `customFont.weight`: Weight (number)
- `customFont.italic`: Italic (boolean)
- `customFont.fontDisplay`: Font Display
- `customFont.format`: File Format
- `customFont.fileName`: File Name
- `customFont.hostedUrl`: Hosted URL (url)
- `customFont.axes`: Variable Axes
- `customFont.fileHash`: File Hash
- `customFont.uploadedOn`: Uploaded On (datetime)

### `webflow_delete_form_submission`

**Delete Form Submission.** Permanently deletes a form submission; it cannot be restored. Get the submission id from List Form Submissions or List Site Form Submissions. Webflow answers 409 until the site has been published, so run Publish Site first if it does. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formSubmissionId` | string | yes |  | Form Submission ID. Form submission ID. Use List Form Submissions to find it. |

Output fields:

- `success`: Success (boolean)
- `formSubmissionId`: Submission ID

### `webflow_get_form_submission`

**Get Form Submission.** Returns one form submission: its form name, submit date, locale and field values. Get the submission id from List Form Submissions or List Site Form Submissions. Webflow answers 409 until the site has been published, so run Publish Site first if it does. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formSubmissionId` | string | yes |  | Form Submission ID. Form submission ID. Use List Form Submissions to find it. |

Output fields:

- `id`: Submission ID
- `formId`: Form ID
- `displayName`: Form Name
- `siteId`: Site ID
- `workspaceId`: Workspace ID
- `formResponse`: Form Response (an object whose keys vary)
- `dateSubmitted`: Submitted At (datetime)
- `pageId`: Page ID
- `publishedPath`: Published Path
- `localeId`: Locale ID
- `schema`: Field Schema
- `schema[].fieldName`: Field Name
- `schema[].fieldType`: Field Type
- `schema[].fieldElementId`: Field Element ID
- `formElementId`: Form Element ID
- `componentElementId`: Component Element ID

### `webflow_get_form`

**Get Form.** Returns one form's schema: name, page, form element id, response settings and its fields with their types, including hidden fields. Get the form id from List Forms. Webflow answers 409 until the site has been published, so run Publish Site first if it does. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. Form ID. Use List Forms to find it. |

Output fields:

- `id`: Form ID
- `displayName`: Name
- `createdOn`: Created On (datetime)
- `lastUpdated`: Last Updated (datetime)
- `fields`: Form Fields (an object whose keys vary)
- `fields.displayName`: Name
- `fields.type`: Field Type
- `fields.placeholder`: Placeholder
- `fields.userVisible`: Visible To User (boolean)
- `fields.fieldElementId`: Field Element ID
- `responseSettings`: Response Settings
- `responseSettings.redirectUrl`: Redirect URL (url)
- `responseSettings.redirectMethod`: Redirect Method
- `responseSettings.redirectAction`: Redirect Action
- `responseSettings.sendEmailConfirmation`: Send Email Confirmation (boolean)
- `siteId`: Site ID
- `siteDomainId`: Site Domain ID
- `pageId`: Page ID
- `formElementId`: Form Element ID
- `pageName`: Page Name
- `workspaceId`: Workspace ID
- `componentId`: Component ID
- `componentElementId`: Component Element ID

### `webflow_list_form_submissions`

**List Form Submissions.** Lists the submissions of one form, each with its id, submit date and field values. Pages with limit and offset. A form inside a component counts as a separate form per instance; use List Site Form Submissions with the form element id to get them all. Get the form id from List Forms. Webflow answers 409 until the site has been published, so run Publish Site first if it does. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. Form ID. Use List Forms to find it. |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-100). Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip, for paging. Use the previous response's pagination.offset + limit. Defaults to 0. |

Output fields:

- `formSubmissions`: Form Submissions
- `formSubmissions[].id`: Submission ID
- `formSubmissions[].formId`: Form ID
- `formSubmissions[].displayName`: Form Name
- `formSubmissions[].siteId`: Site ID
- `formSubmissions[].workspaceId`: Workspace ID
- `formSubmissions[].formResponse`: Form Response (an object whose keys vary)
- `formSubmissions[].dateSubmitted`: Submitted At (datetime)
- `formSubmissions[].pageId`: Page ID
- `formSubmissions[].publishedPath`: Published Path
- `formSubmissions[].localeId`: Locale ID
- `formSubmissions[].schema`: Field Schema
- `formSubmissions[].schema[].fieldName`: Field Name
- `formSubmissions[].schema[].fieldType`: Field Type
- `formSubmissions[].schema[].fieldElementId`: Field Element ID
- `formSubmissions[].formElementId`: Form Element ID
- `formSubmissions[].componentElementId`: Component Element ID
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_list_forms`

**List Forms.** Lists the forms on a site, with each form's id, name, page, fields and form element id. Pages with limit and offset. Get the site id from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-100). Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip, for paging. Use the previous response's pagination.offset + limit. Defaults to 0. |

Output fields:

- `forms`: Forms
- `forms[].id`: Form ID
- `forms[].displayName`: Name
- `forms[].createdOn`: Created On (datetime)
- `forms[].lastUpdated`: Last Updated (datetime)
- `forms[].fields`: Form Fields (an object whose keys vary)
- `forms[].fields.displayName`: Name
- `forms[].fields.type`: Field Type
- `forms[].fields.placeholder`: Placeholder
- `forms[].fields.userVisible`: Visible To User (boolean)
- `forms[].fields.fieldElementId`: Field Element ID
- `forms[].responseSettings`: Response Settings
- `forms[].responseSettings.redirectUrl`: Redirect URL (url)
- `forms[].responseSettings.redirectMethod`: Redirect Method
- `forms[].responseSettings.redirectAction`: Redirect Action
- `forms[].responseSettings.sendEmailConfirmation`: Send Email Confirmation (boolean)
- `forms[].siteId`: Site ID
- `forms[].siteDomainId`: Site Domain ID
- `forms[].pageId`: Page ID
- `forms[].formElementId`: Form Element ID
- `forms[].pageName`: Page Name
- `forms[].workspaceId`: Workspace ID
- `forms[].componentId`: Component ID
- `forms[].componentElementId`: Component Element ID
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_list_site_form_submissions`

**List Site Form Submissions.** Lists the form submissions across a whole site, optionally only those of one form element, which also gathers every component instance of that form. Pages with limit and offset. Get the site id from List Sites and the element id (formElementId) from List Forms. Webflow answers 409 until the site has been published, so run Publish Site first if it does. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. Webflow site ID, e.g. "580e63e98c9a982ac9b8b741". Use List Sites to find it. |
| `elementId` | string | no |  | Form Element ID. Only return submissions of this form element: the formElementId from List Forms. |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-100). Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip, for paging. Use the previous response's pagination.offset + limit. Defaults to 0. |

Output fields:

- `formSubmissions`: Form Submissions
- `formSubmissions[].id`: Submission ID
- `formSubmissions[].formId`: Form ID
- `formSubmissions[].displayName`: Form Name
- `formSubmissions[].siteId`: Site ID
- `formSubmissions[].workspaceId`: Workspace ID
- `formSubmissions[].formResponse`: Form Response (an object whose keys vary)
- `formSubmissions[].dateSubmitted`: Submitted At (datetime)
- `formSubmissions[].pageId`: Page ID
- `formSubmissions[].publishedPath`: Published Path
- `formSubmissions[].localeId`: Locale ID
- `formSubmissions[].schema`: Field Schema
- `formSubmissions[].schema[].fieldName`: Field Name
- `formSubmissions[].schema[].fieldType`: Field Type
- `formSubmissions[].schema[].fieldElementId`: Field Element ID
- `formSubmissions[].formElementId`: Form Element ID
- `formSubmissions[].componentElementId`: Component Element ID
- `pagination`: Pagination
- `pagination.limit`: Page Size (number)
- `pagination.offset`: Offset (number)
- `pagination.total`: Total Count (number)

### `webflow_update_form_submission`

**Update Form Submission.** Sets the values of hidden fields on a form submission; only hidden fields already defined on the form can be set, and fields not given keep their value. Get Form lists the form fields. Get the submission id from List Form Submissions or List Site Form Submissions. Webflow answers 409 until the site has been published, so run Publish Site first if it does. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formSubmissionId` | string | yes |  | Form Submission ID. Form submission ID. Use List Form Submissions to find it. |
| `formSubmissionData` | JSON | yes |  | Hidden Field Values. JSON object mapping each hidden field name on the form to its new value, e.g. {"status": "contacted"}. |

Output fields:

- `id`: Submission ID
- `formId`: Form ID
- `displayName`: Form Name
- `siteId`: Site ID
- `workspaceId`: Workspace ID
- `formResponse`: Form Response (an object whose keys vary)
- `dateSubmitted`: Submitted At (datetime)
- `pageId`: Page ID
- `publishedPath`: Published Path
- `localeId`: Locale ID
- `formElementId`: Form Element ID
- `componentElementId`: Component Element ID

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
