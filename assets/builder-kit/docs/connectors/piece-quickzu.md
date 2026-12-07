# Quickzu

Streamline ordering from whatsapp

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-quickzu'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Token

> 1. Login to your Quickzu Dashboard.
> 2. Go to **https://app.quickzu.com/dash/settings/api-webhooks**.
> 3. Copy **API Token** to the clipboard and paste it.

## Actions

### `quickzu_add_product`

**Add Product.** Creates a new product in a Quickzu store, requiring a name, category, MRP price, unit, and unit value. Use to add an item to the catalog. Not idempotent: each call creates a separate product even with identical input. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `desc` | string | no |  | Description. |
| `categoryId` | string | yes |  | Category. A value the product loads from the provider, such as an id; write the value itself. |
| `mrp` | number | yes |  | MRP Price. |
| `price` | number | no |  | Selling Price. Selling price should be equal or less than MRP. |
| `unit` | string | yes | `"kilogram"` | Unit. One of `"piece"`, `"kilogram"`, `"Gram"`, `"pound"`, `"litre"`, `"mili litre"`, `"dozen"`, `"feet"`, `"meter"`, `"square feet"`, `"square meter"`, `"set"`, `"hour"`, `"day"`, `"service"`, `"combo"`, `"box"`, `"pack"`, `"bottle"`, `"whole"`, `"slice"`, `"bulk"`. |
| `value_per_unit` | number | yes | `1` | Unit Value. |
| `availability` | boolean | yes | `true` | Availability. |
| `exclude_tax` | boolean | yes | `false` | Exclude Tax. |
| `enable_variants` | boolean | yes | `false` | Enable Variants. |
| `status` | boolean | yes | `true` | Status. |

Output fields:

- `_id`: Product ID
- `name`: Name
- `desc`: Description
- `mrp`: MRP Price (number)
- `price`: Selling Price (number)
- `unit`: Unit
- `value_per_unit`: Unit Value (number)
- `sku`: SKU
- `status`: Active (boolean)
- `availability`: Available (boolean)
- `enable_variants`: Variants Enabled (boolean)
- `exclude_tax`: Exclude Tax (boolean)
- `stock_enabled`: Stock Tracking Enabled (boolean)
- `available_stock`: Available Stock (number)
- `picture`: Picture (image)
- `picture_thumb`: Thumbnail (image)
- `category`: Category
- `shop`: Shop ID

### `quickzu_update_product`

**Update Product.** Updates an existing Quickzu product identified by its product ID; only the provided fields (name, price, category, availability, etc.) are changed. Use to edit a product already in the catalog. Idempotent: repeating with the same input leaves the product in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `productId` | string | yes |  | Product. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Name. |
| `desc` | string | no |  | Description. |
| `categoryId` | string | no |  | Category. A value the product loads from the provider, such as an id; write the value itself. |
| `mrp` | number | no |  | MRP Price. |
| `price` | number | no |  | Selling Price. Selling price should be equal or less than MRP. |
| `unit` | string | no |  | Unit. One of `"piece"`, `"kilogram"`, `"Gram"`, `"pound"`, `"litre"`, `"mili litre"`, `"dozen"`, `"feet"`, `"meter"`, `"square feet"`, `"square meter"`, `"set"`, `"hour"`, `"day"`, `"service"`, `"combo"`, `"box"`, `"pack"`, `"bottle"`, `"whole"`, `"slice"`, `"bulk"`. |
| `value_per_unit` | number | no |  | Unit Value. |
| `availability` | string | no |  | Availability. One of `"yes"`, `"no"`. |
| `exclude_tax` | string | no |  | Exclude Tax. One of `"yes"`, `"no"`. |
| `enable_variants` | string | no |  | Enable Variants. One of `"yes"`, `"no"`. |
| `status` | string | no |  | Status. One of `"yes"`, `"no"`. |
| `nonveg` | string | no |  | Non-Veg. One of `"yes"`, `"no"`. |

Output fields:

- `_id`: Product ID
- `name`: Name
- `desc`: Description
- `mrp`: MRP Price (number)
- `price`: Selling Price (number)
- `unit`: Unit
- `value_per_unit`: Unit Value (number)
- `sku`: SKU
- `status`: Active (boolean)
- `availability`: Available (boolean)
- `enable_variants`: Variants Enabled (boolean)
- `exclude_tax`: Exclude Tax (boolean)
- `stock_enabled`: Stock Tracking Enabled (boolean)
- `available_stock`: Available Stock (number)
- `picture`: Picture (image)
- `picture_thumb`: Thumbnail (image)
- `category`: Category
- `shop`: Shop ID

### `quickzu_delete_product`

**Delete Product.** Permanently removes a product from a Quickzu store by its product ID. Use to delete a catalog item. Not idempotent: deleting a product that is already gone or does not exist fails with an error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `productId` | string | yes |  | Product. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `status`: Success (boolean)
- `message`: Message

### `quickzu_list_products`

**List Products.** Retrieves products from a Quickzu store. With no search term or category it returns all products; supplying a name term and/or a category filters the result to matches. Use to look up products or resolve a product ID before another action. Idempotent read-only lookup. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `term` | string | no |  | Product name that need to be search.. |
| `categoryId` | string | no |  | Category. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `data`: Products
- `data[]._id`: Product ID
- `data[].name`: Name
- `data[].desc`: Description
- `data[].mrp`: MRP Price (number)
- `data[].price`: Selling Price (number)
- `data[].unit`: Unit
- `data[].value_per_unit`: Unit Value (number)
- `data[].sku`: SKU
- `data[].status`: Active (boolean)
- `data[].availability`: Available (boolean)
- `data[].enable_variants`: Variants Enabled (boolean)
- `data[].exclude_tax`: Exclude Tax (boolean)
- `data[].stock_enabled`: Stock Tracking Enabled (boolean)
- `data[].available_stock`: Available Stock (number)
- `data[].picture`: Picture (image)
- `data[].picture_thumb`: Thumbnail (image)
- `data[].category`: Category
- `data[].shop`: Shop ID
- `total`: Total (number)

### `quickzu_create_category`

**Create Category.** Creates a new product category in a Quickzu store from a name and active status. Use to add a category before assigning products to it. Not idempotent: each call creates a separate category even with the same name. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Category Name. |
| `status` | boolean | yes | `true` | Category Status. |

Output fields:

- `_id`: Category ID
- `name`: Name
- `status`: Active (boolean)
- `index`: Sort Index (number)
- `shop`: Shop ID

### `quickzu_update_category`

**Update Category.** Updates an existing Quickzu category identified by its category ID, changing its name and/or active status. Use to rename a category or toggle its visibility. Idempotent: repeating with the same input leaves the category in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `categoryId` | string | yes |  | Category. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Category Name. |
| `status` | boolean | yes | `false` | Category Status. |

Output fields:

- `status`: Success (boolean)
- `message`: Message

### `quickzu_delete_category`

**Delete Category.** Permanently removes a category from a Quickzu store by its category ID. Use to delete a catalog category. Not idempotent: deleting a category that is already gone or does not exist fails with an error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `categoryId` | string | yes |  | Category. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `status`: Success (boolean)
- `message`: Message

### `quickzu_list_categories`

**List Categories.** Retrieves categories from a Quickzu store. With no search term it returns all categories; supplying a name term filters to matches. Use to look up categories or resolve a category ID before another action. Idempotent read-only lookup. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `term` | string | no |  | Search Term. Category name that need to be search. |

Output fields:

- `data`: Categories
- `data[]._id`: Category ID
- `data[].name`: Name
- `data[].status`: Active (boolean)
- `data[].index`: Sort Index (number)
- `data[].shop`: Shop ID
- `total`: Total (number)

### `quickzu_get_order_details`

**Get Order Details.** Retrieves the full details of a single Quickzu order by its order ID. Use to inspect one specific order (customer, items, totals, status). Requires a known order ID. Idempotent read-only lookup. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orderId` | string | yes |  | Order. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `_id`: Order ID
- `order_id`: Order Number (number)
- `status`: Status
- `order_type`: Order Type
- `customer`: Customer
- `customer.full_name`: Name
- `customer.phone`: Phone
- `customer.address`: Address
- `products`: Items
- `products[].qty`: Quantity (number)
- `products[].amount`: Amount (number)
- `products[].product`: Product
- `products[].product._id`: Product ID
- `products[].product.name`: Name
- `products[].product.price`: Price (number)
- `products[].product.unit`: Unit
- `currency`: Currency
- `sub_total`: Subtotal (number)
- `taxes_amount`: Taxes (number)
- `delivery_charges`: Delivery Charges (number)
- `item_level_discount`: Item Discount (number)
- `subtotal_discount`: Subtotal Discount (number)
- `total_amount`: Total Amount
- `coupon_code`: Coupon Code
- `instruction`: Instruction
- `payment_mode`: Payment Mode
- `payment_status`: Payment Status
- `transaction_id`: Transaction ID
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)

### `quickzu_list_orders`

**List Orders.** Retrieves a paginated list of all orders for a Quickzu store, controlled by page number and page size. Use to browse order history or find recent orders. Idempotent read-only lookup. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | yes | `1` | Current page number. |
| `limit` | number | yes | `20` | Number of orders per page. |

Output fields:

- `data`: Orders
- `data[]._id`: Order ID
- `data[].order_id`: Order Number (number)
- `data[].status`: Status
- `data[].order_type`: Order Type
- `data[].customer`: Customer
- `data[].customer.full_name`: Name
- `data[].customer.phone`: Phone
- `data[].customer.address`: Address
- `data[].products`: Items
- `data[].products[].qty`: Quantity (number)
- `data[].products[].amount`: Amount (number)
- `data[].products[].product`: Product
- `data[].products[].product._id`: Product ID
- `data[].products[].product.name`: Name
- `data[].products[].product.price`: Price (number)
- `data[].products[].product.unit`: Unit
- `data[].currency`: Currency
- `data[].sub_total`: Subtotal (number)
- `data[].taxes_amount`: Taxes (number)
- `data[].delivery_charges`: Delivery Charges (number)
- `data[].item_level_discount`: Item Discount (number)
- `data[].subtotal_discount`: Subtotal Discount (number)
- `data[].total_amount`: Total Amount
- `data[].coupon_code`: Coupon Code
- `data[].instruction`: Instruction
- `data[].payment_mode`: Payment Mode
- `data[].payment_status`: Payment Status
- `data[].transaction_id`: Transaction ID
- `data[].createdAt`: Created At (datetime)
- `data[].updatedAt`: Updated At (datetime)
- `total`: Total (number)

### `quickzu_list_live_orders`

**List Live Orders.** Retrieves currently active (live) orders for a Quickzu store, grouped by order status, with a per-status limit on how many are returned. Use to monitor in-progress orders rather than full history. Idempotent read-only lookup. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | yes | `15` | Number of live orders that need to be fetched per order status. |

Output fields:

- `data`: Orders by Status
- `status`: Success (boolean)

### `quickzu_update_order_status`

**Update Order Status.** Sets the status of an existing Quickzu order (identified by order ID) to one of the predefined status values. Use to advance or change an order in its fulfillment lifecycle. Idempotent: setting the same status repeatedly leaves the order in the same state. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orderId` | string | yes |  | Order. A value the product loads from the provider, such as an id; write the value itself. |
| `status` | string | yes |  | Order Status. One of `"pending"`, `"paid"`, `"accepted"`, `"cancelled"`, `"done"`. |

Output fields:

- `_id`: Order ID
- `order_id`: Order Number (number)
- `status`: Status
- `order_type`: Order Type
- `customer`: Customer
- `customer.full_name`: Name
- `customer.phone`: Phone
- `customer.address`: Address
- `products`: Items
- `products[].qty`: Quantity (number)
- `products[].amount`: Amount (number)
- `products[].product`: Product
- `products[].product._id`: Product ID
- `products[].product.name`: Name
- `products[].product.price`: Price (number)
- `products[].product.unit`: Unit
- `currency`: Currency
- `sub_total`: Subtotal (number)
- `taxes_amount`: Taxes (number)
- `delivery_charges`: Delivery Charges (number)
- `item_level_discount`: Item Discount (number)
- `subtotal_discount`: Subtotal Discount (number)
- `total_amount`: Total Amount
- `coupon_code`: Coupon Code
- `instruction`: Instruction
- `payment_mode`: Payment Mode
- `payment_status`: Payment Status
- `transaction_id`: Transaction ID
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)

### `quickzu_create_product_discount`

**Create Product Discount.** Creates a new discount for category or product level. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Promotion / Discount Title. |
| `start_date` | ISO date-time string | yes |  | Valid From. Please use YYYY-MM-DD format. |
| `end_date` | ISO date-time string | yes |  | Valid To. Please use YYYY-MM-DD format. |
| `filter_type` | string | yes |  | Filter. Choose what gets discount (products/categories). One of `"PRODUCTS"`, `"CATEGORIES"`, `"ALL_PRODUCTS"`. |
| `selectedFilterValues` | object | yes |  | Select Option. An object whose fields depend on other inputs; the product shows them. |
| `type` | string | yes |  | Discount. One of `"PERCENTAGE"`, `"FLAT"`, `"FIXED_PRICE"`. |
| `value` | number | yes |  | Discount Value. |
| `is_enabled` | boolean | yes | `true` | Enabled ?. |
| `is_visible` | boolean | yes | `true` | Visibility. |

Output fields:

- `_id`: Discount ID
- `title`: Title
- `promo_code`: Promo Code
- `discount_method`: Discount Method
- `filter_type`: Applies To
- `type`: Value Type
- `value`: Value (number)
- `minimum_cart_value`: Minimum Cart Value (number)
- `max_users_limit`: Maximum Uses (number)
- `start_date`: Valid From (date)
- `end_date`: Valid To (date)
- `is_enabled`: Enabled (boolean)
- `is_visible`: Visible (boolean)

### `quickzu_create_promo_code`

**Create Promo/Coupon Code.** Creates a new promo code for category or product level. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Promotion / Discount Title. |
| `start_date` | ISO date-time string | yes |  | Valid From. Please use YYYY-MM-DD format. |
| `end_date` | ISO date-time string | yes |  | Valid To. Please use YYYY-MM-DD format. |
| `filter_type` | string | yes |  | Filter. Choose what gets discount (products/categories). One of `"PRODUCTS"`, `"CATEGORIES"`, `"ALL_PRODUCTS"`. |
| `selectedFilterValues` | object | yes |  | Select Option. An object whose fields depend on other inputs; the product shows them. |
| `promo_code` | string | yes |  | Promo Code. |
| `minimum_cart_value` | number | yes |  | Minimum Order Amount. |
| `max_users_limit` | number | yes |  | Maximum Promo Code Limit. |
| `type` | string | yes |  | Discount. One of `"PERCENTAGE"`, `"FLAT"`. |
| `value` | number | yes |  | Discount Value. |
| `is_enabled` | boolean | yes | `true` | Enabled ?. |
| `is_visible` | boolean | yes | `true` | Visibility. |

Output fields:

- `_id`: Discount ID
- `title`: Title
- `promo_code`: Promo Code
- `discount_method`: Discount Method
- `filter_type`: Applies To
- `type`: Value Type
- `value`: Value (number)
- `minimum_cart_value`: Minimum Cart Value (number)
- `max_users_limit`: Maximum Uses (number)
- `start_date`: Valid From (date)
- `end_date`: Valid To (date)
- `is_enabled`: Enabled (boolean)
- `is_visible`: Visible (boolean)

### `ai_create_product_discount`

**Create Product Discount.** Creates an automatic item-level discount in a Quickzu store that applies without a code between Valid From and Valid To (YYYY-MM-DD). Set Applies To to PRODUCTS with Product IDs, CATEGORIES with Category IDs, or ALL_PRODUCTS with no IDs; get IDs from List Products or List Categories. Value Type PERCENTAGE takes a percent, FLAT an amount off, FIXED_PRICE the new price. For a code shoppers type at checkout use Create Promo Code instead. Not idempotent: each call creates a separate discount. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. Name of the discount shown to shoppers, e.g. "Summer Sale". |
| `start_date` | string | yes |  | Valid From. First day the discount applies, in YYYY-MM-DD format. |
| `end_date` | string | yes |  | Valid To. Last day the discount applies, in YYYY-MM-DD format. |
| `filter_type` | string | yes |  | Applies To. PRODUCTS needs Product IDs, CATEGORIES needs Category IDs, ALL_PRODUCTS needs neither. One of `"PRODUCTS"`, `"CATEGORIES"`, `"ALL_PRODUCTS"`. |
| `product_ids` | array | no |  | Product IDs. Product IDs (the _id from List Products). Required when Applies To is PRODUCTS. |
| `category_ids` | array | no |  | Category IDs. Category IDs (the _id from List Categories). Required when Applies To is CATEGORIES. |
| `type` | string | yes |  | Value Type. PERCENTAGE, FLAT (amount off) or FIXED_PRICE (new price). One of `"PERCENTAGE"`, `"FLAT"`, `"FIXED_PRICE"`. |
| `value` | number | yes |  | Value. Percent, amount off or fixed price, depending on Value Type. |
| `is_enabled` | boolean | no | `true` | Enabled. |
| `is_visible` | boolean | no | `true` | Visible. |

Output fields:

- `_id`: Discount ID
- `title`: Title
- `promo_code`: Promo Code
- `discount_method`: Discount Method
- `filter_type`: Applies To
- `type`: Value Type
- `value`: Value (number)
- `minimum_cart_value`: Minimum Cart Value (number)
- `max_users_limit`: Maximum Uses (number)
- `start_date`: Valid From (date)
- `end_date`: Valid To (date)
- `is_enabled`: Enabled (boolean)
- `is_visible`: Visible (boolean)

### `ai_create_promo_code`

**Create Promo Code.** Creates a promo/coupon code in a Quickzu store that shoppers enter at checkout to get a subtotal discount between Valid From and Valid To (YYYY-MM-DD), with a minimum cart value and a maximum number of uses. Set Applies To to PRODUCTS with Product IDs, CATEGORIES with Category IDs, or ALL_PRODUCTS with no IDs; get IDs from List Products or List Categories. Value Type PERCENTAGE takes a percent, FLAT an amount off. For an automatic discount with no code use Create Product Discount instead. Not idempotent: each call creates a separate promo even with the same code. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. Name of the discount shown to shoppers, e.g. "Summer Sale". |
| `start_date` | string | yes |  | Valid From. First day the discount applies, in YYYY-MM-DD format. |
| `end_date` | string | yes |  | Valid To. Last day the discount applies, in YYYY-MM-DD format. |
| `filter_type` | string | yes |  | Applies To. PRODUCTS needs Product IDs, CATEGORIES needs Category IDs, ALL_PRODUCTS needs neither. One of `"PRODUCTS"`, `"CATEGORIES"`, `"ALL_PRODUCTS"`. |
| `product_ids` | array | no |  | Product IDs. Product IDs (the _id from List Products). Required when Applies To is PRODUCTS. |
| `category_ids` | array | no |  | Category IDs. Category IDs (the _id from List Categories). Required when Applies To is CATEGORIES. |
| `promo_code` | string | yes |  | Promo Code. Code shoppers enter at checkout, e.g. "SAVE10". |
| `minimum_cart_value` | number | yes |  | Minimum Cart Value. Smallest cart subtotal the code accepts. Use 0 for no minimum. |
| `max_users_limit` | number | yes |  | Maximum Uses. How many times the code can be redeemed in total. |
| `type` | string | yes |  | Value Type. PERCENTAGE or FLAT (amount off). One of `"PERCENTAGE"`, `"FLAT"`. |
| `value` | number | yes |  | Value. Percent or amount off, depending on Value Type. |
| `is_enabled` | boolean | no | `true` | Enabled. |
| `is_visible` | boolean | no | `true` | Visible. |

Output fields:

- `_id`: Discount ID
- `title`: Title
- `promo_code`: Promo Code
- `discount_method`: Discount Method
- `filter_type`: Applies To
- `type`: Value Type
- `value`: Value (number)
- `minimum_cart_value`: Minimum Cart Value (number)
- `max_users_limit`: Maximum Uses (number)
- `start_date`: Valid From (date)
- `end_date`: Valid To (date)
- `is_enabled`: Enabled (boolean)
- `is_visible`: Visible (boolean)

### `quickzu_update_business_time`

**Update Business Time.** Sets the weekly operating hours for a Quickzu store, supplying start/end times and an open/closed status per weekday. Use to configure when the store accepts orders. Idempotent: submitting the same schedule repeatedly leaves the store settings in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `items` | array | yes |  | Business Hours. Each item: { `weekday`, `start`, `end`, `status` }. |

Output fields:

- `status`: Success (boolean)
- `message`: Message
