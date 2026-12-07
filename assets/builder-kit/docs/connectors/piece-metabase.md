# Metabase

The simplest way to ask questions and learn from data

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-metabase'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> Metabase authentication requires a baseUrl and a password.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `baseUrl` | string | yes |  | Metabase API base URL. |
| `apiKey` | string | yes |  | API key. Generate one on your Metabase instance (settings -> authentication -> API keys) |
| `embeddingKey` | string | no |  | Embedding key. Needed if you want to generate a graph of a question (settings -> embedding -> static embedding). |

## Actions

### `getQuestion`

**Get question.** Runs a saved Metabase question (card) by its ID and returns the query result rows. Use to pull live data from an existing report rather than writing raw SQL. Optionally pass a parameters object (keyed by parameter slug) to filter the query; slugs not defined on the card are ignored. Read-only and idempotent — re-running with the same inputs re-executes the query without side effects. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `questionId` | string | yes |  | Metabase question ID. |
| `parameters` | object | no |  | Parameters (slug name -> value). |

Output fields:

- `data`: Data
- `data.rows`: Rows
- `data.cols`: Cols
- `data.cols[].database_type`: Database Type
- `data.cols[].lib/deduplicated-name`: Lib Deduplicated Name
- `data.cols[].lib/original-name`: Lib Original Name
- `data.cols[].name`: Name
- `data.cols[].lib/source`: Lib Source
- `data.cols[].lib/source-column-alias`: Lib Source Column Alias
- `data.cols[].source`: Source
- `data.cols[].field_ref`: Field Ref
- `data.cols[].effective_type`: Effective Type
- `data.cols[].lib/desired-column-alias`: Lib Desired Column Alias
- `data.cols[].display_name`: Display Name
- `data.cols[].base_type`: Base Type
- `data.native_form`: Native Form
- `data.results_timezone`: Results Timezone
- `data.results_metadata`: Results Metadata
- `data.results_metadata.columns`: Columns
- `data.insights`: Insights
- `cached`: Cached
- `database_id`: Database ID (number)
- `started_at`: Started At (datetime)
- `json_query`: JSON Query
- `json_query.constraints`: Constraints
- `json_query.constraints.max-results`: Max Results (number)
- `json_query.constraints.max-results-bare-rows`: Max Results Bare Rows (number)
- `json_query.lib/type`: Lib Type
- `json_query.stages`: Stages
- `json_query.stages[].template-tags`: Template Tags
- `json_query.stages[].lib/type`: Lib Type
- `json_query.stages[].native`: Native
- `json_query.middleware`: Middleware
- `json_query.cache-strategy`: Cache Strategy
- `json_query.database`: Database (number)
- `json_query.parameters`: Parameters
- `json_query.parameters[].id`: ID
- `json_query.parameters[].type`: Type
- `json_query.parameters[].value`: Value
- `json_query.parameters[].target`: Target
- `average_execution_time`: Average Execution Time
- `status`: Status
- `context`: Context
- `tenant_id`: Tenant ID
- `row_count`: Row Count (number)
- `running_time`: Running Time (number)

### `getQuestionPngPreview`

**Get Question PNG Preview.** Fetches a low-resolution PNG preview image of a saved Metabase question (card) by its ID and saves it as a file. Use when an agent needs a quick visual snapshot of a report rather than the underlying data rows. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `questionId` | string | yes |  | Metabase question ID. |

### `getDashboardQuestions`

**Get Dashboard Questions.** Runs every question (card) on a Metabase dashboard, identified by dashboard ID, and returns all of their results plus the dashboard's available parameters in one consolidated response. Use to retrieve data from an entire dashboard at once rather than fetching cards individually. Optionally pass a parameters object (keyed by parameter slug) applied across all cards. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dashboardId` | string | yes |  | Metabase Dashboard ID. |
| `parameters` | object | no |  | Parameters (slug name -> value). Dashboard parameters to apply to all questions. |

Output fields:

- `dashboard_name`: Dashboard Name
- `available_parameters`: Available Parameters
- `available_parameters[].id`: ID
- `available_parameters[].name`: Name
- `available_parameters[].slug`: Slug
- `available_parameters[].type`: Type
- `available_parameters[].possible_values`: Possible Values
- `cards_results`: Cards Results (an object whose keys vary)
- `cards_results.name`: Name
- `cards_results.data`: Data
- `cards_results.data[].ID`: ID (number)
- `cards_results.data[].Title`: Title
- `cards_results.data[].Category`: Category

### `embedQuestion`

**Embed question.** Updates a Metabase question (card) by its ID to toggle static embedding on or off and set how each parameter is exposed in the embed (disabled, editable, or locked). Use when configuring a question for external embedding. This mutates the card's settings, but is idempotent — re-running with the same inputs leaves the card in the same configured state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `questionId` | string | yes |  | Metabase question ID. |
| `enableEmbedding` | boolean | yes | `true` | Enable embedding. Whether to enable embedding for this question. |
| `parameterSettings` | object | no |  | Parameter settings. Configure how each parameter should be handled in the embed. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `embeddingParams`: Embedding Params (an object whose keys vary)

### `getGraphQuestion`

**Get the graph of the question.** Renders the chart/graph of a Metabase question (by ID) via a signed embed URL in a headless browser and saves a high-resolution PNG screenshot. Use when an agent needs the rendered visualization of a report rather than its data rows. Requires the connection's embedding key to be set and the question to be published for embedding; the question must already exist. Read-only and idempotent — it does not modify Metabase. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `questionId` | string | yes |  | Metabase question ID. |
| `parameters` | object | no |  | Parameters (slug name -> value). |
| `graphName` | string | no |  | The name of the graph (without the extension). |
| `waitTime` | number | yes | `5` | Wait Time (seconds). How long to wait for the graph to render completely in seconds. |

### `metabase_add_group_member`

**Add Group Member.** Adds a user to a permission group and returns the group's memberships. Needs an admin key; fails if the user is already a member. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | number | yes |  | Group ID. Numeric ID of the permission group. Get it from List Groups. |
| `userId` | number | yes |  | User ID. Numeric ID of the Metabase user. Get it from List Users or Get Current User. |

Output fields:

- `[].email`: Email (email)
- `[].first_name`: First Name
- `[].type`: Type
- `[].membership_id`: Membership ID (number)
- `[].group_id`: Group ID (number)
- `[].is_superuser`: Is Superuser (boolean)
- `[].id`: ID (number)
- `[].last_name`: Last Name
- `[].user_id`: User ID (number)
- `[].common_name`: Common Name

### `metabase_check_database_health`

**Check Database Health.** Tests Metabase's connection to a database and returns its status; an unreachable database returns an error status. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `databaseId` | number | yes |  | Database ID. Numeric ID of the connected database. Get it from List Databases. |

Output fields:

- `status`: Status

### `metabase_convert_query_to_native`

**Convert Query to Native.** Returns the native SQL (or database query) that a query-builder (MBQL) query compiles to, without running it. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `datasetQuery` | JSON | yes |  | Dataset Query. An MBQL query, e.g. {"database": 1, "type": "query", "query": {"source-table": 2, "limit": 10}}. Get it from a card's `dataset_query` (Get Card). |

Output fields:

- `query`: Query
- `params`: Params

### `metabase_copy_card`

**Copy Card.** Creates a copy of a question (card) in the same collection and returns the new card. Each call creates another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cardId` | number | yes |  | Card ID. Numeric ID of the question (card or model). Get it from List Cards or Search. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `table_id`: Table ID
- `creator`: Creator
- `creator.id`: ID (number)
- `creator.first_name`: First Name
- `creator.last_name`: Last Name
- `creator.email`: Email (email)
- `creator.common_name`: Common Name
- `database_id`: Database ID (number)
- `enable_embedding`: Enable Embedding (boolean)
- `collection_id`: Collection ID (number)
- `query_type`: Query Type
- `name`: Name
- `document_id`: Document ID
- `last_used_at`: Last Used At (datetime)
- `dashboard`: Dashboard
- `type`: Type
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `embedding_params`: Embedding Params
- `cache_ttl`: Cache TTL
- `dataset_query`: Dataset Query
- `id`: ID (number)
- `parameter_mappings`: Parameter Mappings
- `display`: Display
- `entity_id`: Entity ID
- `collection`: Collection
- `collection.description`: Description
- `collection.archived`: Archived (boolean)
- `collection.slug`: Slug
- `collection.name`: Name
- `collection.personal_owner_id`: Personal Owner ID
- `collection.type`: Type
- `collection.id`: ID (number)
- `collection.entity_id`: Entity ID
- `collection.location`: Location
- `collection.created_at`: Created At (datetime)
- `parameters`: Parameters
- `dashboard_id`: Dashboard ID
- `created_at`: Created At (datetime)
- `public_uuid`: Public UUID

### `metabase_copy_dashboard`

**Copy Dashboard.** Creates a copy of a dashboard and returns it. A deep copy also duplicates its questions; a shallow copy reuses them. Each call creates another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dashboardId` | number | yes |  | Dashboard ID. Numeric ID of the dashboard. Get it from List Dashboards or Search. |
| `name` | string | no |  | Name. Name of the copy. Empty = the original name. |
| `description` | string | no |  | Description. |
| `collectionId` | number | no |  | Collection ID. Collection for the copy, from List Collections. Empty = the root collection. |
| `isDeepCopy` | boolean | no | `false` | Deep Copy. Also duplicate the questions on the dashboard. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `enable_embedding`: Enable Embedding (boolean)
- `collection_id`: Collection ID (number)
- `name`: Name
- `caveats`: Caveats
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `embedding_params`: Embedding Params
- `cache_ttl`: Cache TTL
- `id`: ID (number)
- `last_viewed_at`: Last Viewed At (datetime)
- `position`: Position
- `entity_id`: Entity ID
- `parameters`: Parameters
- `parameters[].id`: ID
- `parameters[].name`: Name
- `parameters[].slug`: Slug
- `parameters[].type`: Type
- `created_at`: Created At (datetime)
- `public_uuid`: Public UUID
- `points_of_interest`: Points Of Interest

### `metabase_create_action`

**Create Action.** Creates a Metabase action on a model: a SQL write query, or a basic create/update/delete row action. Needs actions enabled on the model's database. Each call creates a new action. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `modelId` | number | yes |  | Model ID. The model (a card of type model) the action belongs to, from List Cards. |
| `type` | string | yes |  | Type. SQL query, or a basic row action generated from the model. One of `"query"`, `"implicit"`. |
| `databaseId` | number | no |  | Database ID. For SQL actions: the database to run against, from List Databases. |
| `datasetQuery` | JSON | no |  | Dataset Query. For SQL actions: {"database": 1, "type": "native", "native": {"query": "UPDATE orders SET status = {{status}} WHERE id = {{id}}", "template-tags": {}}}. |
| `kind` | string | no |  | Row Action. For basic row actions: which operation. One of `"row/create"`, `"row/update"`, `"row/delete"`. |
| `parameters` | JSON | no |  | Parameters. For SQL actions: the parameter list, e.g. [{"id": "status", "type": "string/=", "target": ["variable", ["template-tag", "status"]]}]. |
| `description` | string | no |  | Description. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `database_id`: Database ID (number)
- `name`: Name
- `type`: Type
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `model_id`: Model ID (number)
- `id`: ID (number)
- `kind`: Kind
- `parameter_mappings`: Parameter Mappings
- `entity_id`: Entity ID
- `parameters`: Parameters
- `parameters[].id`: ID
- `parameters[].display-name`: Display Name
- `parameters[].target`: Target
- `parameters[].type`: Type
- `parameters[].required`: Required (boolean)
- `parameters[].is-auto-increment`: Is Auto Increment (boolean)
- `parameters[].name`: Name
- `parameters[].slug`: Slug
- `created_at`: Created At (datetime)
- `public_uuid`: Public UUID
- `dataset_query`: Dataset Query

### `metabase_create_alert`

**Create Alert.** Creates an email alert on a question (card) that runs on a cron schedule and emails Metabase users and/or external addresses when the condition is met. Each call creates a new alert. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cardId` | number | yes |  | Card ID. Numeric ID of the question (card or model). Get it from List Cards or Search. |
| `cronSchedule` | string | yes |  | Cron Schedule. Quartz cron expression (seconds first), e.g. "0 0 9 * * ?" for every day at 09:00. |
| `sendCondition` | string | no |  | Send When. When the alert fires. Goal conditions need a goal line on the chart. One of `"has_result"`, `"goal_above"`, `"goal_below"`. |
| `sendOnce` | boolean | no | `false` | Send Once. Stop the alert after it fires the first time. |
| `recipientUserIds` | array | no |  | Recipient User IDs. Numeric IDs of Metabase users to email, from List Users. |
| `recipientEmails` | array | no |  | Recipient Emails. External email addresses to send to. |

Output fields:

- `payload_id`: Payload ID (number)
- `payload`: Payload
- `payload.id`: ID (number)
- `payload.card_id`: Card ID (number)
- `payload.send_once`: Send Once (boolean)
- `payload.send_condition`: Send Condition
- `payload.created_at`: Created At (datetime)
- `payload.updated_at`: Updated At (datetime)
- `payload.disable_links`: Disable Links (boolean)
- `payload.card`: Card
- `payload.card.description`: Description
- `payload.card.archived`: Archived (boolean)
- `payload.card.table_id`: Table ID (number)
- `payload.card.database_id`: Database ID (number)
- `payload.card.enable_embedding`: Enable Embedding (boolean)
- `payload.card.collection_id`: Collection ID (number)
- `payload.card.query_type`: Query Type
- `payload.card.name`: Name
- `payload.card.document_id`: Document ID
- `payload.card.last_used_at`: Last Used At (datetime)
- `payload.card.type`: Type
- `payload.card.creator_id`: Creator ID (number)
- `payload.card.updated_at`: Updated At (datetime)
- `payload.card.embedding_params`: Embedding Params
- `payload.card.cache_ttl`: Cache TTL
- `payload.card.dataset_query`: Dataset Query
- `payload.card.id`: ID (number)
- `payload.card.parameter_mappings`: Parameter Mappings
- `payload.card.display`: Display
- `payload.card.entity_id`: Entity ID
- `payload.card.parameters`: Parameters
- `payload.card.dashboard_id`: Dashboard ID
- `payload.card.created_at`: Created At (datetime)
- `payload.card.public_uuid`: Public UUID
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `payload_type`: Payload Type
- `handlers`: Handlers
- `handlers[].template_id`: Template ID
- `handlers[].channel_type`: Channel Type
- `handlers[].channel`: Channel
- `handlers[].template`: Template
- `handlers[].recipients`: Recipients
- `handlers[].recipients[].type`: Type
- `handlers[].recipients[].updated_at`: Updated At (datetime)
- `handlers[].recipients[].permissions_group_id`: Permissions Group ID
- `handlers[].recipients[].id`: ID (number)
- `handlers[].recipients[].user_id`: User ID (number)
- `handlers[].recipients[].notification_handler_id`: Notification Handler ID (number)
- `handlers[].recipients[].user`: User
- `handlers[].recipients[].created_at`: Created At (datetime)
- `handlers[].channel_id`: Channel ID
- `handlers[].updated_at`: Updated At (datetime)
- `handlers[].notification_id`: Notification ID (number)
- `handlers[].active`: Active (boolean)
- `handlers[].id`: ID (number)
- `handlers[].created_at`: Created At (datetime)
- `creator_id`: Creator ID (number)
- `subscriptions`: Subscriptions
- `subscriptions[].id`: ID (number)
- `subscriptions[].notification_id`: Notification ID (number)
- `subscriptions[].type`: Type
- `subscriptions[].event_name`: Event Name
- `subscriptions[].created_at`: Created At (datetime)
- `subscriptions[].cron_schedule`: Cron Schedule
- `subscriptions[].ui_display_type`: Ui Display Type
- `updated_at`: Updated At (datetime)
- `active`: Active (boolean)
- `id`: ID (number)
- `created_at`: Created At (datetime)

### `metabase_create_bookmark`

**Create Bookmark.** Bookmarks an item for the connection's user. Fails if it is already bookmarked. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model` | string | yes |  | Item Type. One of `"card"`, `"dashboard"`, `"collection"`, `"document"`. |
| `itemId` | number | yes |  | Item ID. Numeric ID of the item, from Search or the matching List action. |

Output fields:

- `id`: ID (number)
- `user_id`: User ID (number)
- `collection_id`: Collection ID (number)
- `created_at`: Created At (datetime)
- `document_id`: Document ID (number)
- `card_id`: Card ID (number)
- `dashboard_id`: Dashboard ID (number)

### `metabase_create_card_public_link`

**Create Card Public Link.** Makes a question (card) viewable by anyone with the link and returns its public UUID; the link is {base URL}/public/question/{uuid}. Returns the existing UUID if the card is already shared. Needs an admin key and public sharing enabled. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cardId` | number | yes |  | Card ID. Numeric ID of the question (card or model). Get it from List Cards or Search. |

Output fields:

- `uuid`: UUID

### `metabase_create_card`

**Create Card.** Saves a new question (card), model or metric from a query definition. For SQL pass a native query; get database IDs from List Databases. Each call creates a new card. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `datasetQuery` | JSON | yes |  | Dataset Query. The query. SQL example: {"database": 1, "type": "native", "native": {"query": "SELECT * FROM orders LIMIT 10"}}. MBQL example: {"database": 1, "type": "query", "query": {"source-table": 2}}. |
| `display` | string | no |  | Display. Visualization type, e.g. table, bar, line, pie, scalar. Empty = table. |
| `parameters` | JSON | no |  | Parameters. Filter widgets for the SQL template tags, as a list. Needed before Run Card Query can filter by slug. Example for a {{category}} field-filter tag: [{"id": "<tag id>", "slug": "category", "name": "Category", "type": "string/=", "target": ["dimension", ["template-tag", "category"]]}]. Empty = none. |
| `visualizationSettings` | JSON | no |  | Visualization Settings. Visualization settings object. Empty = defaults. |
| `description` | string | no |  | Description. |
| `collectionId` | number | no |  | Collection ID. Numeric ID of the collection. Get it from List Collections. Empty = the root collection ("Our analytics"). |
| `dashboardId` | number | no |  | Dashboard ID. Save the question inside this dashboard instead of a collection. Get it from List Dashboards. |
| `type` | string | no |  | Type. Question, model or metric. Empty = question. One of `"question"`, `"model"`, `"metric"`. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `table_id`: Table ID (number)
- `creator`: Creator
- `creator.id`: ID (number)
- `creator.first_name`: First Name
- `creator.last_name`: Last Name
- `creator.email`: Email (email)
- `creator.common_name`: Common Name
- `database_id`: Database ID (number)
- `enable_embedding`: Enable Embedding (boolean)
- `collection_id`: Collection ID (number)
- `query_type`: Query Type
- `name`: Name
- `document_id`: Document ID
- `last_used_at`: Last Used At (datetime)
- `dashboard`: Dashboard
- `dashboard.name`: Name
- `dashboard.id`: ID (number)
- `dashboard.moderation_status`: Moderation Status
- `type`: Type
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `embedding_params`: Embedding Params
- `cache_ttl`: Cache TTL
- `dataset_query`: Dataset Query
- `id`: ID (number)
- `parameter_mappings`: Parameter Mappings
- `display`: Display
- `entity_id`: Entity ID
- `collection`: Collection
- `collection.description`: Description
- `collection.archived`: Archived (boolean)
- `collection.slug`: Slug
- `collection.name`: Name
- `collection.personal_owner_id`: Personal Owner ID
- `collection.type`: Type
- `collection.id`: ID (number)
- `collection.entity_id`: Entity ID
- `collection.location`: Location
- `collection.created_at`: Created At (datetime)
- `parameters`: Parameters
- `parameters[].id`: ID
- `parameters[].name`: Name
- `parameters[].slug`: Slug
- `parameters[].type`: Type
- `parameters[].target`: Target
- `dashboard_id`: Dashboard ID (number)
- `created_at`: Created At (datetime)
- `public_uuid`: Public UUID
- `persisted`: Persisted (boolean)

### `metabase_create_collection`

**Create Collection.** Creates a collection (folder), optionally inside another one. Each call creates a new collection, even with the same name. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `description` | string | no |  | Description. |
| `parentId` | number | no |  | Parent Collection ID. Create it inside this collection, from List Collections. Empty = the root collection. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `slug`: Slug
- `name`: Name
- `personal_owner_id`: Personal Owner ID
- `type`: Type
- `id`: ID (number)
- `entity_id`: Entity ID
- `location`: Location
- `created_at`: Created At (datetime)

### `metabase_create_dashboard_public_link`

**Create Dashboard Public Link.** Makes a dashboard viewable by anyone with the link and returns its public UUID; the link is {base URL}/public/dashboard/{uuid}. Returns the existing UUID if already shared. Needs an admin key and public sharing enabled. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dashboardId` | number | yes |  | Dashboard ID. Numeric ID of the dashboard. Get it from List Dashboards or Search. |

Output fields:

- `uuid`: UUID

### `metabase_create_dashboard_subscription`

**Create Dashboard Subscription.** Creates an email subscription that sends every card of a dashboard on a schedule to Metabase users and/or external addresses. Each call creates a new subscription. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dashboardId` | number | yes |  | Dashboard ID. Numeric ID of the dashboard. Get it from List Dashboards or Search. |
| `name` | string | no |  | Name. Subscription name. Empty = the dashboard name. |
| `scheduleType` | string | yes |  | Frequency. One of `"hourly"`, `"daily"`, `"weekly"`, `"monthly"`. |
| `scheduleHour` | number | no |  | Hour. Hour of day (0-23, instance time zone) for daily, weekly and monthly. Defaults to 8. |
| `scheduleDay` | string | no |  | Day. Day of the week for weekly, or with "first"/"last" for monthly. One of `"mon"`, `"tue"`, `"wed"`, `"thu"`, `"fri"`, `"sat"`, `"sun"`. |
| `scheduleFrame` | string | no |  | Monthly On. For monthly: the first, middle or last day (or weekday with Day) of the month. One of `"first"`, `"mid"`, `"last"`. |
| `skipIfEmpty` | boolean | no | `false` | Skip If Empty. Do not send when every card has no results. |
| `recipientUserIds` | array | no |  | Recipient User IDs. Numeric IDs of Metabase users to email, from List Users. |
| `recipientEmails` | array | no |  | Recipient Emails. External email addresses to send to. |

Output fields:

- `archived`: Archived (boolean)
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `channels`: Channels
- `channels[].schedule_type`: Schedule Type
- `channels[].schedule_hour`: Schedule Hour (number)
- `channels[].channel_type`: Channel Type
- `channels[].schedule_frame`: Schedule Frame
- `channels[].recipients`: Recipients
- `channels[].recipients[].email`: Email (email)
- `channels[].recipients[].first_name`: First Name
- `channels[].recipients[].last_name`: Last Name
- `channels[].recipients[].common_name`: Common Name
- `channels[].recipients[].id`: ID (number)
- `channels[].channel_id`: Channel ID
- `channels[].updated_at`: Updated At (datetime)
- `channels[].pulse_id`: Pulse ID (number)
- `channels[].id`: ID (number)
- `channels[].schedule_day`: Schedule Day
- `channels[].entity_id`: Entity ID
- `channels[].enabled`: Enabled (boolean)
- `channels[].created_at`: Created At (datetime)
- `collection_id`: Collection ID (number)
- `name`: Name
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `id`: ID (number)
- `cards`: Cards
- `cards[].description`: Description
- `cards[].format_rows`: Format Rows (boolean)
- `cards[].include_xls`: Include XLS (boolean)
- `cards[].dashboard_card_id`: Dashboard Card ID (number)
- `cards[].collection_id`: Collection ID (number)
- `cards[].name`: Name
- `cards[].pivot_results`: Pivot Results (boolean)
- `cards[].id`: ID (number)
- `cards[].parameter_mappings`: Parameter Mappings
- `cards[].include_csv`: Include CSV (boolean)
- `cards[].display`: Display
- `cards[].dashboard_id`: Dashboard ID (number)
- `entity_id`: Entity ID
- `skip_if_empty`: Skip If Empty (boolean)
- `parameters`: Parameters
- `disable_links`: Disable Links (boolean)
- `dashboard_id`: Dashboard ID (number)
- `created_at`: Created At (datetime)

### `metabase_create_dashboard`

**Create Dashboard.** Creates a new, empty dashboard in a collection. Add cards afterwards with Update Dashboard (dashcards). Each call creates a new dashboard. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `description` | string | no |  | Description. |
| `collectionId` | number | no |  | Collection ID. Numeric ID of the collection. Get it from List Collections. Empty = the root collection ("Our analytics"). |
| `parameters` | JSON | no |  | Parameters. Dashboard filters, as an array: [{"id": "a1b2c3d4", "name": "Category", "slug": "category", "type": "string/="}]. Empty = no filters. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `dashcards`: Dashcards
- `can_set_cache_policy`: Can Set Cache Policy (boolean)
- `tabs`: Tabs
- `enable_embedding`: Enable Embedding (boolean)
- `collection_id`: Collection ID (number)
- `name`: Name
- `caveats`: Caveats
- `collection_authority_level`: Collection Authority Level
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `embedding_params`: Embedding Params
- `cache_ttl`: Cache TTL
- `last_used_param_values`: Last Used Param Values
- `id`: ID (number)
- `last_viewed_at`: Last Viewed At (datetime)
- `position`: Position
- `entity_id`: Entity ID
- `collection`: Collection
- `collection.name`: Name
- `collection.id`: ID
- `collection.description`: Description
- `collection.archived`: Archived (boolean)
- `collection.slug`: Slug
- `collection.personal_owner_id`: Personal Owner ID
- `collection.type`: Type
- `collection.entity_id`: Entity ID
- `collection.location`: Location
- `collection.created_at`: Created At (datetime)
- `parameters`: Parameters
- `parameters[].id`: ID
- `parameters[].name`: Name
- `parameters[].slug`: Slug
- `parameters[].type`: Type
- `created_at`: Created At (datetime)
- `public_uuid`: Public UUID
- `points_of_interest`: Points Of Interest

### `metabase_create_document`

**Create Document.** Creates a document (rich-text report) in a collection from plain text or ProseMirror JSON. Each call creates a new document. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `text` | string | no |  | Text. Plain-text content; blank lines separate paragraphs. Set this or Content, not both. |
| `content` | JSON | no |  | Content. Rich content as a ProseMirror document, e.g. {"type": "doc", "content": [{"type": "paragraph", "content": [{"type": "text", "text": "Hello"}]}]}. Set this or Text, not both. |
| `collectionId` | number | no |  | Collection ID. Numeric ID of the collection. Get it from List Collections. Empty = the root collection ("Our analytics"). |

Output fields:

- `archived`: Archived (boolean)
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `collection_id`: Collection ID (number)
- `name`: Name
- `creator_id`: Creator ID (number)
- `content_type`: Content Type
- `updated_at`: Updated At (datetime)
- `document`: Document
- `document.type`: Type
- `document.content`: Content
- `id`: ID (number)
- `is_placeholder`: Is Placeholder (boolean)
- `last_viewed_at`: Last Viewed At (datetime)
- `entity_id`: Entity ID
- `exploration_id`: Exploration ID
- `created_at`: Created At (datetime)
- `public_uuid`: Public UUID

### `metabase_create_glossary_entry`

**Create Glossary Entry.** Adds a term and its definition to the business glossary. Each call creates a new entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `term` | string | yes |  | Term. |
| `definition` | string | yes |  | Definition. |

Output fields:

- `id`: ID (number)
- `term`: Term
- `definition`: Definition
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `creator_id`: Creator ID (number)
- `entity_id`: Entity ID
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name

### `metabase_create_group`

**Create Group.** Creates a permission group. Fails if a group with the same name exists. Needs an admin key. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |

Output fields:

- `id`: ID (number)
- `name`: Name
- `entity_id`: Entity ID
- `magic_group_type`: Magic Group Type

### `metabase_create_segment`

**Create Segment.** Creates a segment: a named filter on a table that users can reuse. Needs an admin key. Each call creates a new segment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `definition` | JSON | yes |  | Definition. The filter as a full MBQL query on one table, e.g. {"database": 1, "type": "query", "query": {"source-table": 2, "filter": ["=", ["field", 13, null], "Gizmo"]}}. Get table and field ids from Get Table Metadata. |
| `description` | string | no |  | Description. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `table_id`: Table ID (number)
- `definition`: Definition
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `name`: Name
- `caveats`: Caveats
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `id`: ID (number)
- `entity_id`: Entity ID
- `created_at`: Created At (datetime)
- `points_of_interest`: Points Of Interest

### `metabase_create_snippet`

**Create Snippet.** Creates a reusable SQL snippet that SQL questions can include as {{snippet: Name}}. Names must be unique; a duplicate name fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Unique snippet name, used as {{snippet: Name}} in SQL. |
| `content` | string | yes |  | SQL. The SQL fragment. |
| `description` | string | no |  | Description. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `content`: Content
- `collection_id`: Collection ID
- `name`: Name
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `id`: ID (number)
- `entity_id`: Entity ID
- `template_tags`: Template Tags
- `created_at`: Created At (datetime)

### `metabase_create_timeline_event`

**Create Timeline Event.** Adds an event (e.g. a launch or outage) to a timeline so it shows on time-series charts. Each call creates a new event. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timelineId` | number | yes |  | Timeline ID. Numeric ID of the timeline. Get it from List Timelines. |
| `name` | string | yes |  | Name. |
| `timestamp` | ISO date-time string | yes |  | Timestamp. When the event happened, ISO 8601, e.g. 2026-05-01T09:00:00Z. |
| `timezone` | string | no |  | Time Zone. IANA time zone of the timestamp, e.g. Europe/Berlin. Defaults to UTC. |
| `timeMatters` | boolean | no | `false` | Time Matters. Show the time of day, not just the date. |
| `description` | string | no |  | Description. |
| `icon` | string | no |  | Icon. Icon shown on charts. Empty = default. One of `"star"`, `"cake"`, `"mail"`, `"warning"`, `"bell"`, `"cloud"`. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `timezone`: Timezone
- `time_matters`: Time Matters (boolean)
- `name`: Name
- `timeline_id`: Timeline ID (number)
- `icon`: Icon
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `id`: ID (number)
- `timestamp`: Timestamp (datetime)
- `created_at`: Created At (datetime)

### `metabase_create_timeline`

**Create Timeline.** Creates an event timeline in a collection; add events with Create Timeline Event. Each call creates a new timeline. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `description` | string | no |  | Description. |
| `collectionId` | number | no |  | Collection ID. Numeric ID of the collection. Get it from List Collections. Empty = the root collection ("Our analytics"). |
| `icon` | string | no |  | Icon. Icon shown on charts. Empty = default. One of `"star"`, `"cake"`, `"mail"`, `"warning"`, `"bell"`, `"cloud"`. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `default`: Default (boolean)
- `collection_id`: Collection ID (number)
- `name`: Name
- `icon`: Icon
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `id`: ID (number)
- `entity_id`: Entity ID
- `created_at`: Created At (datetime)

### `metabase_create_user`

**Create User.** Creates a user and emails them an invite (when email is configured), optionally adding them to groups. Needs an admin key; fails if the email already exists. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `groupIds` | array | no |  | Group IDs. Numeric IDs of groups to add the user to, from List Groups. Empty = default group only. |

Output fields:

- `email`: Email (email)
- `first_name`: First Name
- `is_data_analyst`: Is Data Analyst (boolean)
- `locale`: Locale
- `last_login`: Last Login
- `is_active`: Is Active (boolean)
- `user_group_memberships`: User Group Memberships
- `user_group_memberships[].id`: ID (number)
- `updated_at`: Updated At (datetime)
- `is_superuser`: Is Superuser (boolean)
- `id`: ID (number)
- `last_name`: Last Name
- `date_joined`: Date Joined (datetime)
- `common_name`: Common Name

### `metabase_deactivate_user`

**Deactivate User.** Deactivates a user so they can no longer log in; their content stays. Reverse it with Reactivate User. Needs an admin key. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | number | yes |  | User ID. Numeric ID of the Metabase user. Get it from List Users or Get Current User. |

Output fields:

- `success`: Success (boolean)

### `metabase_delete_action`

**Delete Action.** Permanently deletes a Metabase action. To hide it instead (recoverable), use Update Action with Archived = Yes. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `actionId` | number | yes |  | Action ID. Numeric ID of the Metabase action. Get it from List Actions. |

Output fields:

- `deleted`: Deleted (boolean)
- `actionId`: Action ID (number)

### `metabase_delete_bookmark`

**Delete Bookmark.** Removes the connection user's bookmark from an item; the item itself is untouched. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model` | string | yes |  | Item Type. One of `"card"`, `"dashboard"`, `"collection"`, `"document"`. |
| `itemId` | number | yes |  | Item ID. Numeric ID of the item, from Search or the matching List action. |

Output fields:

- `deleted`: Deleted (boolean)
- `model`: Model
- `itemId`: Item ID (number)

### `metabase_delete_card_public_link`

**Delete Card Public Link.** Disables a question's public link so it no longer opens without login. A new link from Create Card Public Link gets a different UUID. Needs an admin key. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cardId` | number | yes |  | Card ID. Numeric ID of the question (card or model). Get it from List Cards or Search. |

Output fields:

- `deleted`: Deleted (boolean)
- `cardId`: Card ID (number)

### `metabase_delete_card`

**Delete Card.** Permanently deletes a question (card); this cannot be undone. To move it to the trash instead (recoverable), use Update Card with Archived = Yes. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cardId` | number | yes |  | Card ID. Numeric ID of the question (card or model). Get it from List Cards or Search. |

Output fields:

- `deleted`: Deleted (boolean)
- `cardId`: Card ID (number)

### `metabase_delete_collection`

**Delete Collection.** Permanently deletes a collection that is already in the trash (archive it first with Update Collection); this cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | number | yes |  | Collection ID. Numeric ID of a trashed collection, from List Collections with Archived = Yes. |

Output fields:

- `deleted`: Deleted (boolean)
- `collectionId`: Collection ID (number)

### `metabase_delete_dashboard_public_link`

**Delete Dashboard Public Link.** Disables a dashboard's public link so it no longer opens without login. A new link from Create Dashboard Public Link gets a different UUID. Needs an admin key. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dashboardId` | number | yes |  | Dashboard ID. Numeric ID of the dashboard. Get it from List Dashboards or Search. |

Output fields:

- `deleted`: Deleted (boolean)
- `dashboardId`: Dashboard ID (number)

### `metabase_delete_dashboard`

**Delete Dashboard.** Permanently deletes a dashboard; this cannot be undone. To move it to the trash instead (recoverable), use Update Dashboard with Archived = Yes. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dashboardId` | number | yes |  | Dashboard ID. Numeric ID of the dashboard. Get it from List Dashboards or Search. |

Output fields:

- `deleted`: Deleted (boolean)
- `dashboardId`: Dashboard ID (number)

### `metabase_delete_document`

**Delete Document.** Permanently deletes a document (it is moved to the trash first, as Metabase requires). To only move it to the trash (recoverable), use Update Document with Archived = Yes. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `documentId` | number | yes |  | Document ID. Numeric ID of the document. Get it from List Documents or Search. |

Output fields:

- `deleted`: Deleted (boolean)
- `documentId`: Document ID (number)

### `metabase_delete_glossary_entry`

**Delete Glossary Entry.** Permanently deletes a glossary entry. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `glossaryId` | number | yes |  | Glossary Entry ID. Numeric ID of the glossary entry. Get it from List Glossary Entries. |

Output fields:

- `deleted`: Deleted (boolean)
- `glossaryId`: Glossary ID (number)

### `metabase_delete_group`

**Delete Group.** Permanently deletes a permission group and its memberships; members lose the access it granted. Needs an admin key. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | number | yes |  | Group ID. Numeric ID of the permission group. Get it from List Groups. |

Output fields:

- `deleted`: Deleted (boolean)
- `groupId`: Group ID (number)

### `metabase_delete_segment`

**Delete Segment.** Retires a segment, with a revision message kept in its history. Metabase archives rather than erases it: Get Segment still returns it with archived = true, and it no longer appears in List Segments or the query builder. Needs an admin key. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `segmentId` | number | yes |  | Segment ID. Numeric ID of the segment. Get it from List Segments. |
| `revisionMessage` | string | yes |  | Revision Message. Why the change was made, kept in the history. Required by Metabase. |

Output fields:

- `deleted`: Deleted (boolean)
- `segmentId`: Segment ID (number)

### `metabase_delete_timeline_event`

**Delete Timeline Event.** Permanently deletes a timeline event. To hide it instead (recoverable), use Update Timeline Event with Archived = Yes. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | number | yes |  | Event ID. Numeric ID of the timeline event. Get it from Get Timeline (with events). |

Output fields:

- `deleted`: Deleted (boolean)
- `eventId`: Event ID (number)

### `metabase_delete_timeline`

**Delete Timeline.** Permanently deletes a timeline and all its events. To hide it instead (recoverable), use Update Timeline with Archived = Yes. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timelineId` | number | yes |  | Timeline ID. Numeric ID of the timeline. Get it from List Timelines. |

Output fields:

- `deleted`: Deleted (boolean)
- `timelineId`: Timeline ID (number)

### `metabase_discard_database_field_values`

**Discard Database Field Values.** Deletes the distinct values Metabase cached for filter dropdowns across a database; they are rebuilt on the next scan. Needs an admin key. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `databaseId` | number | yes |  | Database ID. Numeric ID of the connected database. Get it from List Databases. |

Output fields:

- `status`: Status

### `metabase_discard_field_values`

**Discard Field Values.** Deletes the distinct values Metabase cached for one field's filter dropdown; they are rebuilt on the next scan. Needs an admin key. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldId` | number | yes |  | Field ID. Numeric ID of the field (column). Get it from Get Table Metadata or List Database Fields. |

Output fields:

- `status`: Status

### `metabase_discard_table_field_values`

**Discard Table Field Values.** Deletes the distinct values Metabase cached for the table's filter dropdowns; they are rebuilt on the next scan. Needs an admin key. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tableId` | number | yes |  | Table ID. Numeric ID of the table. Get it from List Tables, List Schema Tables or Search. |

Output fields:

- `status`: Status

### `metabase_execute_action`

**Execute Action.** Runs a Metabase action, which writes to the connected database (insert, update or delete rows, or custom SQL). Parameter ids come from Get Action. Each call runs the write again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `actionId` | number | yes |  | Action ID. Numeric ID of the Metabase action. Get it from List Actions. |
| `parameters` | object | no |  | Parameters. Values keyed by parameter id from Get Action, e.g. {"id": 42, "status": "shipped"}. |

Output fields:

- `rows-affected`: Rows Affected (number)

### `metabase_get_action`

**Get Action.** Returns one Metabase action with its type, query and parameters (the parameter ids Execute Action expects). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `actionId` | number | yes |  | Action ID. Numeric ID of the Metabase action. Get it from List Actions. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `database_id`: Database ID (number)
- `name`: Name
- `type`: Type
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `dataset_query`: Dataset Query
- `model_id`: Model ID (number)
- `id`: ID (number)
- `parameter_mappings`: Parameter Mappings
- `entity_id`: Entity ID
- `parameters`: Parameters
- `created_at`: Created At (datetime)
- `public_uuid`: Public UUID

### `metabase_get_alert`

**Get Alert.** Returns one alert with its question, condition, schedule, channels and recipients. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `alertId` | number | yes |  | Alert ID. Numeric ID of the alert (notification). Get it from List Alerts. |

Output fields:

- `payload_id`: Payload ID (number)
- `payload`: Payload
- `payload.id`: ID (number)
- `payload.card_id`: Card ID (number)
- `payload.send_once`: Send Once (boolean)
- `payload.send_condition`: Send Condition
- `payload.created_at`: Created At (datetime)
- `payload.updated_at`: Updated At (datetime)
- `payload.disable_links`: Disable Links (boolean)
- `payload.card`: Card
- `payload.card.description`: Description
- `payload.card.archived`: Archived (boolean)
- `payload.card.table_id`: Table ID (number)
- `payload.card.database_id`: Database ID (number)
- `payload.card.enable_embedding`: Enable Embedding (boolean)
- `payload.card.collection_id`: Collection ID
- `payload.card.query_type`: Query Type
- `payload.card.name`: Name
- `payload.card.document_id`: Document ID
- `payload.card.last_used_at`: Last Used At (datetime)
- `payload.card.type`: Type
- `payload.card.creator_id`: Creator ID (number)
- `payload.card.updated_at`: Updated At (datetime)
- `payload.card.embedding_params`: Embedding Params
- `payload.card.cache_ttl`: Cache TTL
- `payload.card.dataset_query`: Dataset Query
- `payload.card.id`: ID (number)
- `payload.card.parameter_mappings`: Parameter Mappings
- `payload.card.display`: Display
- `payload.card.entity_id`: Entity ID
- `payload.card.parameters`: Parameters
- `payload.card.dashboard_id`: Dashboard ID
- `payload.card.created_at`: Created At (datetime)
- `payload.card.public_uuid`: Public UUID
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `payload_type`: Payload Type
- `handlers`: Handlers
- `handlers[].template_id`: Template ID
- `handlers[].channel_type`: Channel Type
- `handlers[].channel`: Channel
- `handlers[].template`: Template
- `handlers[].recipients`: Recipients
- `handlers[].recipients[].id`: ID (number)
- `handlers[].recipients[].notification_handler_id`: Notification Handler ID (number)
- `handlers[].recipients[].type`: Type
- `handlers[].recipients[].user_id`: User ID
- `handlers[].recipients[].permissions_group_id`: Permissions Group ID
- `handlers[].recipients[].created_at`: Created At (datetime)
- `handlers[].recipients[].updated_at`: Updated At (datetime)
- `handlers[].channel_id`: Channel ID
- `handlers[].updated_at`: Updated At (datetime)
- `handlers[].notification_id`: Notification ID (number)
- `handlers[].active`: Active (boolean)
- `handlers[].id`: ID (number)
- `handlers[].created_at`: Created At (datetime)
- `creator_id`: Creator ID (number)
- `subscriptions`: Subscriptions
- `subscriptions[].id`: ID (number)
- `subscriptions[].notification_id`: Notification ID (number)
- `subscriptions[].type`: Type
- `subscriptions[].event_name`: Event Name
- `subscriptions[].created_at`: Created At (datetime)
- `subscriptions[].cron_schedule`: Cron Schedule
- `subscriptions[].ui_display_type`: Ui Display Type
- `updated_at`: Updated At (datetime)
- `active`: Active (boolean)
- `id`: ID (number)
- `created_at`: Created At (datetime)

### `metabase_get_card_query_metadata`

**Get Card Query Metadata.** Returns the databases, tables and fields (with types) behind a question (card). Use it to learn column names and IDs before editing the query or building filters. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cardId` | number | yes |  | Card ID. Numeric ID of the question (card or model). Get it from List Cards or Search. |

Output fields:

- `databases`: Databases
- `databases[].description`: Description
- `databases[].features`: Features
- `databases[].timezone`: Timezone
- `databases[].auto_run_queries`: Auto Run Queries (boolean)
- `databases[].is_stub`: Is Stub (boolean)
- `databases[].name`: Name
- `databases[].caveats`: Caveats
- `databases[].creator_id`: Creator ID (number)
- `databases[].updated_at`: Updated At (datetime)
- `databases[].provider_name`: Provider Name
- `databases[].native_permissions`: Native Permissions
- `databases[].cache_ttl`: Cache TTL
- `databases[].id`: ID (number)
- `databases[].engine`: Engine
- `databases[].refingerprint`: Refingerprint
- `databases[].created_at`: Created At (datetime)
- `databases[].points_of_interest`: Points Of Interest
- `databases[].admin_details`: Admin Details
- `tables`: Tables
- `tables[].description`: Description
- `tables[].schema`: Schema
- `tables[].fields`: Fields
- `tables[].type`: Type
- `tables[].moderated_status`: Moderated Status
- `tables[].id`: ID
- `tables[].db_id`: DB ID (number)
- `tables[].entity_id`: Entity ID
- `tables[].display_name`: Display Name
- `tables[].metrics`: Metrics
- `fields`: Fields
- `fields[].description`: Description
- `fields[].database_type`: Database Type
- `fields[].semantic_type`: Semantic Type
- `fields[].table_id`: Table ID (number)
- `fields[].coercion_strategy`: Coercion Strategy
- `fields[].database_indexed`: Database Indexed
- `fields[].dimension_interestingness`: Dimension Interestingness
- `fields[].name`: Name
- `fields[].fingerprint_version`: Fingerprint Version (number)
- `fields[].has_field_values`: Has Field Values
- `fields[].database_is_pk`: Database Is PK
- `fields[].caveats`: Caveats
- `fields[].fk_target_field_id`: FK Target Field ID
- `fields[].updated_at`: Updated At (datetime)
- `fields[].custom_position`: Custom Position (number)
- `fields[].database_default`: Database Default
- `fields[].effective_type`: Effective Type
- `fields[].active`: Active (boolean)
- `fields[].parent_id`: Parent ID
- `fields[].id`: ID (number)
- `fields[].last_analyzed`: Last Analyzed
- `fields[].database_partitioned`: Database Partitioned
- `fields[].database_is_auto_increment`: Database Is Auto Increment (boolean)
- `fields[].json_unfolding`: JSON Unfolding (boolean)
- `fields[].position`: Position (number)
- `fields[].visibility_type`: Visibility Type
- `fields[].preview_display`: Preview Display (boolean)
- `fields[].database_is_generated`: Database Is Generated
- `fields[].data_sensitivity`: Data Sensitivity
- `fields[].display_name`: Display Name
- `fields[].database_position`: Database Position (number)
- `fields[].database_required`: Database Required (boolean)
- `fields[].database_is_nullable`: Database Is Nullable
- `fields[].name_field`: Name Field
- `fields[].created_at`: Created At (datetime)
- `fields[].base_type`: Base Type
- `fields[].points_of_interest`: Points Of Interest
- `snippets`: Snippets

### `metabase_get_card`

**Get Card.** Returns one saved question (card), model or metric with its query definition, visualization, collection and filter parameters. Use Run Card Query to get its result rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cardId` | number | yes |  | Card ID. Numeric ID of the question (card or model). Get it from List Cards or Search. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `table_id`: Table ID (number)
- `creator`: Creator
- `creator.id`: ID (number)
- `creator.first_name`: First Name
- `creator.last_name`: Last Name
- `creator.email`: Email (email)
- `creator.common_name`: Common Name
- `database_id`: Database ID (number)
- `enable_embedding`: Enable Embedding (boolean)
- `collection_id`: Collection ID (number)
- `query_type`: Query Type
- `name`: Name
- `document_id`: Document ID
- `last_used_at`: Last Used At (datetime)
- `dashboard`: Dashboard
- `type`: Type
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `embedding_params`: Embedding Params (an object whose keys vary)
- `cache_ttl`: Cache TTL
- `dataset_query`: Dataset Query
- `id`: ID (number)
- `parameter_mappings`: Parameter Mappings
- `display`: Display
- `entity_id`: Entity ID
- `collection`: Collection
- `collection.description`: Description
- `collection.archived`: Archived (boolean)
- `collection.slug`: Slug
- `collection.name`: Name
- `collection.personal_owner_id`: Personal Owner ID
- `collection.type`: Type
- `collection.id`: ID
- `collection.entity_id`: Entity ID
- `collection.location`: Location
- `collection.created_at`: Created At (datetime)
- `parameters`: Parameters
- `parameters[].id`: ID
- `parameters[].name`: Name
- `parameters[].slug`: Slug
- `parameters[].type`: Type
- `parameters[].target`: Target
- `parameters[].values_source_type`: Values Source Type
- `parameters[].values_source_config`: Values Source Config
- `dashboard_id`: Dashboard ID
- `created_at`: Created At (datetime)
- `public_uuid`: Public UUID

### `metabase_get_collection_tree`

**Get Collection Tree.** Returns every collection as a nested tree (each with its children), to resolve a path like "Marketing / Reports" to a collection id. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `excludeArchived` | boolean | no | `true` | Exclude Archived. Leave out trashed collections. |

Output fields:

- `collections`: Collections
- `collections[].description`: Description
- `collections[].archived`: Archived (boolean)
- `collections[].children`: Children
- `collections[].children[].description`: Description
- `collections[].children[].archived`: Archived (boolean)
- `collections[].children[].children`: Children
- `collections[].children[].slug`: Slug
- `collections[].children[].name`: Name
- `collections[].children[].personal_owner_id`: Personal Owner ID
- `collections[].children[].type`: Type
- `collections[].children[].id`: ID (number)
- `collections[].children[].entity_id`: Entity ID
- `collections[].children[].location`: Location
- `collections[].children[].created_at`: Created At (datetime)
- `collections[].slug`: Slug
- `collections[].name`: Name
- `collections[].personal_owner_id`: Personal Owner ID (number)
- `collections[].type`: Type
- `collections[].here`: Here
- `collections[].id`: ID (number)
- `collections[].entity_id`: Entity ID
- `collections[].location`: Location
- `collections[].created_at`: Created At (datetime)
- `count`: Count (number)

### `metabase_get_collection`

**Get Collection.** Returns one collection (name, location, permissions); leave Collection ID empty for the root collection ("Our analytics"). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | number | no |  | Collection ID. Numeric ID of the collection. Get it from List Collections. Empty = the root collection ("Our analytics"). |

Output fields:

- `name`: Name
- `parent_id`: Parent ID (number)
- `id`: ID
- `description`: Description
- `archived`: Archived (boolean)
- `slug`: Slug
- `personal_owner_id`: Personal Owner ID
- `type`: Type
- `entity_id`: Entity ID
- `location`: Location
- `created_at`: Created At (datetime)

### `metabase_get_current_user`

**Get Current User.** Returns the Metabase user the API key acts as, including id, email, admin status and group memberships. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `email`: Email (email)
- `first_name`: First Name
- `has_model`: Has Model (boolean)
- `is_data_analyst`: Is Data Analyst (boolean)
- `locale`: Locale
- `last_login`: Last Login
- `is_active`: Is Active (boolean)
- `updated_at`: Updated At (datetime)
- `group_ids`: Group IDs
- `is_superuser`: Is Superuser (boolean)
- `id`: ID (number)
- `last_name`: Last Name
- `date_joined`: Date Joined (datetime)
- `can_write_any_collection`: Can Write Any Collection (boolean)
- `common_name`: Common Name
- `attributes`: Attributes

### `metabase_get_dashboard_subscription`

**Get Dashboard Subscription.** Returns one dashboard subscription with its cards, channels, schedule and recipients. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriptionId` | number | yes |  | Subscription ID. Numeric ID of the dashboard subscription. Get it from List Dashboard Subscriptions. |

Output fields:

- `archived`: Archived (boolean)
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `channels`: Channels
- `channels[].schedule_type`: Schedule Type
- `channels[].schedule_hour`: Schedule Hour (number)
- `channels[].channel_type`: Channel Type
- `channels[].schedule_frame`: Schedule Frame
- `channels[].recipients`: Recipients
- `channels[].recipients[].email`: Email (email)
- `channels[].channel_id`: Channel ID
- `channels[].updated_at`: Updated At (datetime)
- `channels[].pulse_id`: Pulse ID (number)
- `channels[].id`: ID (number)
- `channels[].schedule_day`: Schedule Day
- `channels[].entity_id`: Entity ID
- `channels[].enabled`: Enabled (boolean)
- `channels[].created_at`: Created At (datetime)
- `collection_id`: Collection ID (number)
- `name`: Name
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `id`: ID (number)
- `cards`: Cards
- `cards[].description`: Description
- `cards[].format_rows`: Format Rows (boolean)
- `cards[].include_xls`: Include XLS (boolean)
- `cards[].dashboard_card_id`: Dashboard Card ID (number)
- `cards[].collection_id`: Collection ID (number)
- `cards[].name`: Name
- `cards[].pivot_results`: Pivot Results (boolean)
- `cards[].id`: ID (number)
- `cards[].parameter_mappings`: Parameter Mappings
- `cards[].include_csv`: Include CSV (boolean)
- `cards[].display`: Display
- `cards[].dashboard_id`: Dashboard ID (number)
- `entity_id`: Entity ID
- `skip_if_empty`: Skip If Empty (boolean)
- `parameters`: Parameters
- `disable_links`: Disable Links (boolean)
- `dashboard_id`: Dashboard ID (number)
- `created_at`: Created At (datetime)

### `metabase_get_dashboard`

**Get Dashboard.** Returns one dashboard with its dashcards (each with its own id and card_id), tabs and filter parameters. Use the dashcard ids with Run Dashboard Card Query. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dashboardId` | number | yes |  | Dashboard ID. Numeric ID of the dashboard. Get it from List Dashboards or Search. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `dashcards`: Dashcards
- `dashcards[].size_x`: Size X (number)
- `dashcards[].collection_authority_level`: Collection Authority Level
- `dashcards[].card`: Card
- `dashcards[].card.description`: Description
- `dashcards[].card.archived`: Archived (boolean)
- `dashcards[].card.table_id`: Table ID
- `dashcards[].card.database_id`: Database ID (number)
- `dashcards[].card.enable_embedding`: Enable Embedding (boolean)
- `dashcards[].card.collection_id`: Collection ID (number)
- `dashcards[].card.query_type`: Query Type
- `dashcards[].card.download_perms`: Download Perms
- `dashcards[].card.name`: Name
- `dashcards[].card.document_id`: Document ID
- `dashcards[].card.last_used_at`: Last Used At (datetime)
- `dashcards[].card.type`: Type
- `dashcards[].card.creator_id`: Creator ID (number)
- `dashcards[].card.updated_at`: Updated At (datetime)
- `dashcards[].card.embedding_params`: Embedding Params
- `dashcards[].card.cache_ttl`: Cache TTL
- `dashcards[].card.dataset_query`: Dataset Query
- `dashcards[].card.id`: ID (number)
- `dashcards[].card.parameter_mappings`: Parameter Mappings
- `dashcards[].card.display`: Display
- `dashcards[].card.entity_id`: Entity ID
- `dashcards[].card.parameters`: Parameters
- `dashcards[].card.dashboard_id`: Dashboard ID (number)
- `dashcards[].card.created_at`: Created At (datetime)
- `dashcards[].card.public_uuid`: Public UUID
- `dashcards[].updated_at`: Updated At (datetime)
- `dashcards[].col`: Col (number)
- `dashcards[].id`: ID (number)
- `dashcards[].parameter_mappings`: Parameter Mappings
- `dashcards[].parameter_mappings[].target`: Target
- `dashcards[].parameter_mappings[].card_id`: Card ID (number)
- `dashcards[].parameter_mappings[].parameter_id`: Parameter ID
- `dashcards[].card_id`: Card ID (number)
- `dashcards[].entity_id`: Entity ID
- `dashcards[].size_y`: Size Y (number)
- `dashcards[].dashboard_id`: Dashboard ID (number)
- `dashcards[].created_at`: Created At (datetime)
- `dashcards[].row`: Row (number)
- `can_set_cache_policy`: Can Set Cache Policy (boolean)
- `tabs`: Tabs
- `enable_embedding`: Enable Embedding (boolean)
- `collection_id`: Collection ID (number)
- `name`: Name
- `caveats`: Caveats
- `collection_authority_level`: Collection Authority Level
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `embedding_params`: Embedding Params
- `cache_ttl`: Cache TTL
- `last_used_param_values`: Last Used Param Values (an object whose keys vary)
- `id`: ID (number)
- `last_viewed_at`: Last Viewed At (datetime)
- `position`: Position
- `entity_id`: Entity ID
- `collection`: Collection
- `collection.description`: Description
- `collection.archived`: Archived (boolean)
- `collection.slug`: Slug
- `collection.name`: Name
- `collection.personal_owner_id`: Personal Owner ID
- `collection.type`: Type
- `collection.id`: ID (number)
- `collection.entity_id`: Entity ID
- `collection.location`: Location
- `collection.created_at`: Created At (datetime)
- `parameters`: Parameters
- `parameters[].id`: ID
- `parameters[].name`: Name
- `parameters[].slug`: Slug
- `parameters[].type`: Type
- `created_at`: Created At (datetime)
- `public_uuid`: Public UUID
- `points_of_interest`: Points Of Interest

### `metabase_get_database_metadata`

**Get Database Metadata.** Returns a database with all of its tables and their fields (names, types, ids) in one call. Large for big warehouses; use List Schema Tables or Get Table Metadata to narrow down. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `databaseId` | number | yes |  | Database ID. Numeric ID of the connected database. Get it from List Databases. |

Output fields:

- `description`: Description
- `features`: Features
- `timezone`: Timezone
- `auto_run_queries`: Auto Run Queries (boolean)
- `is_stub`: Is Stub (boolean)
- `name`: Name
- `caveats`: Caveats
- `tables`: Tables
- `tables[].description`: Description
- `tables[].entity_type`: Entity Type
- `tables[].schema`: Schema
- `tables[].is_writable`: Is Writable
- `tables[].database_require_filter`: Database Require Filter
- `tables[].collection_id`: Collection ID
- `tables[].name`: Name
- `tables[].transform_target`: Transform Target (boolean)
- `tables[].fields`: Fields
- `tables[].fields[].description`: Description
- `tables[].fields[].database_type`: Database Type
- `tables[].fields[].semantic_type`: Semantic Type
- `tables[].fields[].table_id`: Table ID (number)
- `tables[].fields[].coercion_strategy`: Coercion Strategy
- `tables[].fields[].database_indexed`: Database Indexed
- `tables[].fields[].dimension_interestingness`: Dimension Interestingness (number)
- `tables[].fields[].name`: Name
- `tables[].fields[].fingerprint_version`: Fingerprint Version (number)
- `tables[].fields[].has_field_values`: Has Field Values
- `tables[].fields[].database_is_pk`: Database Is PK
- `tables[].fields[].caveats`: Caveats
- `tables[].fields[].fk_target_field_id`: FK Target Field ID (number)
- `tables[].fields[].updated_at`: Updated At (datetime)
- `tables[].fields[].custom_position`: Custom Position (number)
- `tables[].fields[].database_default`: Database Default
- `tables[].fields[].effective_type`: Effective Type
- `tables[].fields[].active`: Active (boolean)
- `tables[].fields[].parent_id`: Parent ID
- `tables[].fields[].id`: ID (number)
- `tables[].fields[].last_analyzed`: Last Analyzed
- `tables[].fields[].database_partitioned`: Database Partitioned
- `tables[].fields[].database_is_auto_increment`: Database Is Auto Increment (boolean)
- `tables[].fields[].json_unfolding`: JSON Unfolding (boolean)
- `tables[].fields[].position`: Position (number)
- `tables[].fields[].visibility_type`: Visibility Type
- `tables[].fields[].target`: Target
- `tables[].fields[].preview_display`: Preview Display (boolean)
- `tables[].fields[].database_is_generated`: Database Is Generated
- `tables[].fields[].data_sensitivity`: Data Sensitivity
- `tables[].fields[].display_name`: Display Name
- `tables[].fields[].database_position`: Database Position (number)
- `tables[].fields[].database_required`: Database Required (boolean)
- `tables[].fields[].database_is_nullable`: Database Is Nullable
- `tables[].fields[].created_at`: Created At (datetime)
- `tables[].fields[].base_type`: Base Type
- `tables[].fields[].points_of_interest`: Points Of Interest
- `tables[].caveats`: Caveats
- `tables[].owner_email`: Owner Email
- `tables[].transform_id`: Transform ID
- `tables[].updated_at`: Updated At (datetime)
- `tables[].is_published`: Is Published (boolean)
- `tables[].owner_user_id`: Owner User ID
- `tables[].active`: Active (boolean)
- `tables[].id`: ID (number)
- `tables[].db_id`: DB ID (number)
- `tables[].archived_at`: Archived At
- `tables[].data_source`: Data Source
- `tables[].visibility_type`: Visibility Type
- `tables[].deactivated_at`: Deactivated At
- `tables[].data_authority`: Data Authority
- `tables[].is_upload`: Is Upload (boolean)
- `tables[].display_name`: Display Name
- `tables[].data_layer`: Data Layer
- `tables[].metrics`: Metrics
- `tables[].metrics[].description`: Description
- `tables[].metrics[].archived`: Archived (boolean)
- `tables[].metrics[].table_id`: Table ID (number)
- `tables[].metrics[].database_id`: Database ID (number)
- `tables[].metrics[].enable_embedding`: Enable Embedding (boolean)
- `tables[].metrics[].collection_id`: Collection ID (number)
- `tables[].metrics[].query_type`: Query Type
- `tables[].metrics[].name`: Name
- `tables[].metrics[].document_id`: Document ID
- `tables[].metrics[].last_used_at`: Last Used At (datetime)
- `tables[].metrics[].type`: Type
- `tables[].metrics[].creator_id`: Creator ID (number)
- `tables[].metrics[].updated_at`: Updated At (datetime)
- `tables[].metrics[].embedding_params`: Embedding Params
- `tables[].metrics[].cache_ttl`: Cache TTL
- `tables[].metrics[].dataset_query`: Dataset Query
- `tables[].metrics[].id`: ID (number)
- `tables[].metrics[].parameter_mappings`: Parameter Mappings
- `tables[].metrics[].display`: Display
- `tables[].metrics[].entity_id`: Entity ID
- `tables[].metrics[].parameters`: Parameters
- `tables[].metrics[].dashboard_id`: Dashboard ID
- `tables[].metrics[].created_at`: Created At (datetime)
- `tables[].metrics[].public_uuid`: Public UUID
- `tables[].created_at`: Created At (datetime)
- `tables[].estimated_row_count`: Estimated Row Count
- `tables[].points_of_interest`: Points Of Interest
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `provider_name`: Provider Name
- `cache_ttl`: Cache TTL
- `id`: ID (number)
- `engine`: Engine
- `refingerprint`: Refingerprint
- `created_at`: Created At (datetime)
- `points_of_interest`: Points Of Interest
- `admin_details`: Admin Details

### `metabase_get_database`

**Get Database.** Returns one connected database (engine, settings, sync status), optionally with its tables and their fields. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `databaseId` | number | yes |  | Database ID. Numeric ID of the connected database. Get it from List Databases. |
| `include` | string | no |  | Include. Also return tables, or tables with their fields. Empty = database only. One of `"tables"`, `"tables.fields"`. |

Output fields:

- `description`: Description
- `features`: Features
- `timezone`: Timezone
- `auto_run_queries`: Auto Run Queries (boolean)
- `is_stub`: Is Stub (boolean)
- `name`: Name
- `caveats`: Caveats
- `tables`: Tables
- `tables[].description`: Description
- `tables[].entity_type`: Entity Type
- `tables[].schema`: Schema
- `tables[].is_writable`: Is Writable
- `tables[].database_require_filter`: Database Require Filter
- `tables[].collection_id`: Collection ID
- `tables[].name`: Name
- `tables[].transform_target`: Transform Target (boolean)
- `tables[].caveats`: Caveats
- `tables[].owner_email`: Owner Email
- `tables[].transform_id`: Transform ID
- `tables[].updated_at`: Updated At (datetime)
- `tables[].is_published`: Is Published (boolean)
- `tables[].owner_user_id`: Owner User ID
- `tables[].active`: Active (boolean)
- `tables[].id`: ID (number)
- `tables[].db_id`: DB ID (number)
- `tables[].archived_at`: Archived At
- `tables[].data_source`: Data Source
- `tables[].visibility_type`: Visibility Type
- `tables[].deactivated_at`: Deactivated At
- `tables[].data_authority`: Data Authority
- `tables[].is_upload`: Is Upload (boolean)
- `tables[].display_name`: Display Name
- `tables[].data_layer`: Data Layer
- `tables[].created_at`: Created At (datetime)
- `tables[].estimated_row_count`: Estimated Row Count
- `tables[].points_of_interest`: Points Of Interest
- `tables[].fields`: Fields
- `tables[].fields[].description`: Description
- `tables[].fields[].database_type`: Database Type
- `tables[].fields[].semantic_type`: Semantic Type
- `tables[].fields[].table_id`: Table ID (number)
- `tables[].fields[].coercion_strategy`: Coercion Strategy
- `tables[].fields[].database_indexed`: Database Indexed
- `tables[].fields[].dimension_interestingness`: Dimension Interestingness (number)
- `tables[].fields[].name`: Name
- `tables[].fields[].fingerprint_version`: Fingerprint Version (number)
- `tables[].fields[].has_field_values`: Has Field Values
- `tables[].fields[].database_is_pk`: Database Is PK
- `tables[].fields[].caveats`: Caveats
- `tables[].fields[].fk_target_field_id`: FK Target Field ID (number)
- `tables[].fields[].updated_at`: Updated At (datetime)
- `tables[].fields[].custom_position`: Custom Position (number)
- `tables[].fields[].database_default`: Database Default
- `tables[].fields[].effective_type`: Effective Type
- `tables[].fields[].active`: Active (boolean)
- `tables[].fields[].parent_id`: Parent ID
- `tables[].fields[].id`: ID (number)
- `tables[].fields[].last_analyzed`: Last Analyzed
- `tables[].fields[].database_partitioned`: Database Partitioned
- `tables[].fields[].database_is_auto_increment`: Database Is Auto Increment (boolean)
- `tables[].fields[].json_unfolding`: JSON Unfolding (boolean)
- `tables[].fields[].position`: Position (number)
- `tables[].fields[].visibility_type`: Visibility Type
- `tables[].fields[].target`: Target
- `tables[].fields[].preview_display`: Preview Display (boolean)
- `tables[].fields[].database_is_generated`: Database Is Generated
- `tables[].fields[].data_sensitivity`: Data Sensitivity
- `tables[].fields[].display_name`: Display Name
- `tables[].fields[].database_position`: Database Position (number)
- `tables[].fields[].database_required`: Database Required (boolean)
- `tables[].fields[].database_is_nullable`: Database Is Nullable
- `tables[].fields[].created_at`: Created At (datetime)
- `tables[].fields[].base_type`: Base Type
- `tables[].fields[].points_of_interest`: Points Of Interest
- `can-manage`: Can Manage (boolean)
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `provider_name`: Provider Name
- `cache_ttl`: Cache TTL
- `id`: ID (number)
- `schedules`: Schedules
- `schedules.metadata_sync`: Metadata Sync
- `schedules.metadata_sync.schedule_minute`: Schedule Minute (number)
- `schedules.metadata_sync.schedule_day`: Schedule Day
- `schedules.metadata_sync.schedule_frame`: Schedule Frame
- `schedules.metadata_sync.schedule_hour`: Schedule Hour
- `schedules.metadata_sync.schedule_type`: Schedule Type
- `schedules.cache_field_values`: Cache Field Values
- `schedules.cache_field_values.schedule_minute`: Schedule Minute (number)
- `schedules.cache_field_values.schedule_day`: Schedule Day
- `schedules.cache_field_values.schedule_frame`: Schedule Frame
- `schedules.cache_field_values.schedule_hour`: Schedule Hour (number)
- `schedules.cache_field_values.schedule_type`: Schedule Type
- `engine`: Engine
- `refingerprint`: Refingerprint
- `router_user_attribute`: Router User Attribute
- `created_at`: Created At (datetime)
- `points_of_interest`: Points Of Interest
- `admin_details`: Admin Details

### `metabase_get_document`

**Get Document.** Returns one document with its rich-text content (ProseMirror JSON) and the cards it embeds. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `documentId` | number | yes |  | Document ID. Numeric ID of the document. Get it from List Documents or Search. |

Output fields:

- `archived`: Archived (boolean)
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `collection_id`: Collection ID (number)
- `name`: Name
- `creator_id`: Creator ID (number)
- `content_type`: Content Type
- `updated_at`: Updated At (datetime)
- `document`: Document
- `document.type`: Type
- `document.content`: Content
- `id`: ID (number)
- `is_placeholder`: Is Placeholder (boolean)
- `last_viewed_at`: Last Viewed At (datetime)
- `entity_id`: Entity ID
- `exploration_id`: Exploration ID
- `created_at`: Created At (datetime)
- `public_uuid`: Public UUID

### `metabase_get_field_summary`

**Get Field Summary.** Returns quick statistics for a field: its row count and number of distinct values. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldId` | number | yes |  | Field ID. Numeric ID of the field (column). Get it from Get Table Metadata or List Database Fields. |

### `metabase_get_field`

**Get Field.** Returns one field's metadata: name, display name, base and semantic type, visibility, foreign-key target and table. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldId` | number | yes |  | Field ID. Numeric ID of the field (column). Get it from Get Table Metadata or List Database Fields. |

Output fields:

- `description`: Description
- `database_type`: Database Type
- `semantic_type`: Semantic Type
- `table_id`: Table ID (number)
- `coercion_strategy`: Coercion Strategy
- `table`: Table
- `table.description`: Description
- `table.entity_type`: Entity Type
- `table.schema`: Schema
- `table.is_writable`: Is Writable
- `table.database_require_filter`: Database Require Filter
- `table.db`: DB
- `table.db.description`: Description
- `table.db.features`: Features
- `table.db.timezone`: Timezone
- `table.db.auto_run_queries`: Auto Run Queries (boolean)
- `table.db.is_stub`: Is Stub (boolean)
- `table.db.name`: Name
- `table.db.caveats`: Caveats
- `table.db.creator_id`: Creator ID (number)
- `table.db.updated_at`: Updated At (datetime)
- `table.db.provider_name`: Provider Name
- `table.db.cache_ttl`: Cache TTL
- `table.db.id`: ID (number)
- `table.db.engine`: Engine
- `table.db.refingerprint`: Refingerprint
- `table.db.created_at`: Created At (datetime)
- `table.db.points_of_interest`: Points Of Interest
- `table.db.admin_details`: Admin Details
- `table.collection_id`: Collection ID
- `table.name`: Name
- `table.transform_target`: Transform Target (boolean)
- `table.caveats`: Caveats
- `table.owner_email`: Owner Email
- `table.transform_id`: Transform ID
- `table.updated_at`: Updated At (datetime)
- `table.is_published`: Is Published (boolean)
- `table.owner_user_id`: Owner User ID
- `table.active`: Active (boolean)
- `table.id`: ID (number)
- `table.db_id`: DB ID (number)
- `table.archived_at`: Archived At
- `table.data_source`: Data Source
- `table.visibility_type`: Visibility Type
- `table.deactivated_at`: Deactivated At
- `table.data_authority`: Data Authority
- `table.is_upload`: Is Upload (boolean)
- `table.display_name`: Display Name
- `table.data_layer`: Data Layer
- `table.created_at`: Created At (datetime)
- `table.estimated_row_count`: Estimated Row Count
- `table.points_of_interest`: Points Of Interest
- `database_indexed`: Database Indexed
- `dimension_interestingness`: Dimension Interestingness
- `name`: Name
- `fingerprint_version`: Fingerprint Version (number)
- `has_field_values`: Has Field Values
- `database_is_pk`: Database Is PK
- `caveats`: Caveats
- `fk_target_field_id`: FK Target Field ID
- `updated_at`: Updated At (datetime)
- `custom_position`: Custom Position (number)
- `database_default`: Database Default
- `effective_type`: Effective Type
- `active`: Active (boolean)
- `parent_id`: Parent ID
- `id`: ID (number)
- `last_analyzed`: Last Analyzed
- `database_partitioned`: Database Partitioned
- `database_is_auto_increment`: Database Is Auto Increment (boolean)
- `json_unfolding`: JSON Unfolding (boolean)
- `position`: Position (number)
- `visibility_type`: Visibility Type
- `target`: Target
- `preview_display`: Preview Display (boolean)
- `database_is_generated`: Database Is Generated
- `data_sensitivity`: Data Sensitivity
- `display_name`: Display Name
- `database_position`: Database Position (number)
- `database_required`: Database Required (boolean)
- `database_is_nullable`: Database Is Nullable
- `name_field`: Name Field
- `created_at`: Created At (datetime)
- `base_type`: Base Type
- `points_of_interest`: Points Of Interest

### `metabase_get_group`

**Get Group.** Returns a permission group with its members; each member carries the membership_id that Remove Group Member needs. Needs an admin key. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | number | yes |  | Group ID. Numeric ID of the permission group. Get it from List Groups. |

Output fields:

- `id`: ID (number)
- `name`: Name
- `entity_id`: Entity ID
- `magic_group_type`: Magic Group Type
- `members`: Members

### `metabase_get_segment`

**Get Segment.** Returns one segment with its filter definition and table. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `segmentId` | number | yes |  | Segment ID. Numeric ID of the segment. Get it from List Segments. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `table_id`: Table ID (number)
- `definition`: Definition
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `name`: Name
- `caveats`: Caveats
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `id`: ID (number)
- `entity_id`: Entity ID
- `created_at`: Created At (datetime)
- `points_of_interest`: Points Of Interest

### `metabase_get_snippet`

**Get Snippet.** Returns one SQL snippet with its name, content and collection. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `snippetId` | number | yes |  | Snippet ID. Numeric ID of the SQL snippet. Get it from List Snippets. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `content`: Content
- `collection_id`: Collection ID
- `name`: Name
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `id`: ID (number)
- `entity_id`: Entity ID
- `template_tags`: Template Tags
- `created_at`: Created At (datetime)

### `metabase_get_table_data`

**Get Table Data.** Returns rows and columns from a table without writing a query. Metabase caps the rows returned; use Run Query with a LIMIT for precise control. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tableId` | number | yes |  | Table ID. Numeric ID of the table. Get it from List Tables, List Schema Tables or Search. |

Output fields:

- `data`: Data
- `data.rows`: Rows
- `data.cols`: Cols
- `data.cols[].description`: Description
- `data.cols[].database_type`: Database Type
- `data.cols[].semantic_type`: Semantic Type
- `data.cols[].table_id`: Table ID (number)
- `data.cols[].lib/deduplicated-name`: Lib Deduplicated Name
- `data.cols[].lib/original-name`: Lib Original Name
- `data.cols[].name`: Name
- `data.cols[].lib/source`: Lib Source
- `data.cols[].lib/source-column-alias`: Lib Source Column Alias
- `data.cols[].lib/original-display-name`: Lib Original Display Name
- `data.cols[].source`: Source
- `data.cols[].field_ref`: Field Ref
- `data.cols[].effective_type`: Effective Type
- `data.cols[].active`: Active (boolean)
- `data.cols[].id`: ID (number)
- `data.cols[].lib/desired-column-alias`: Lib Desired Column Alias
- `data.cols[].position`: Position (number)
- `data.cols[].visibility_type`: Visibility Type
- `data.cols[].display_name`: Display Name
- `data.cols[].base_type`: Base Type
- `data.native_form`: Native Form
- `data.results_timezone`: Results Timezone
- `database_id`: Database ID (number)
- `started_at`: Started At (datetime)
- `status`: Status
- `row_count`: Row Count (number)
- `running_time`: Running Time (number)

### `metabase_get_table_metadata`

**Get Table Metadata.** Returns a table with its fields (ids, names, types, semantic types, foreign keys). Use it to find field ids and column names before querying. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tableId` | number | yes |  | Table ID. Numeric ID of the table. Get it from List Tables, List Schema Tables or Search. |
| `includeHiddenFields` | boolean | no | `false` | Include Hidden Fields. Also return fields hidden in the data model. |
| `includeSensitiveFields` | boolean | no | `false` | Include Sensitive Fields. Also return fields marked sensitive. |

Output fields:

- `description`: Description
- `entity_type`: Entity Type
- `schema`: Schema
- `is_writable`: Is Writable
- `database_require_filter`: Database Require Filter
- `db`: DB
- `db.description`: Description
- `db.features`: Features
- `db.timezone`: Timezone
- `db.auto_run_queries`: Auto Run Queries (boolean)
- `db.is_stub`: Is Stub (boolean)
- `db.name`: Name
- `db.caveats`: Caveats
- `db.creator_id`: Creator ID (number)
- `db.updated_at`: Updated At (datetime)
- `db.provider_name`: Provider Name
- `db.cache_ttl`: Cache TTL
- `db.id`: ID (number)
- `db.engine`: Engine
- `db.refingerprint`: Refingerprint
- `db.created_at`: Created At (datetime)
- `db.points_of_interest`: Points Of Interest
- `db.admin_details`: Admin Details
- `collection_id`: Collection ID
- `name`: Name
- `transform_target`: Transform Target (boolean)
- `fields`: Fields
- `fields[].description`: Description
- `fields[].database_type`: Database Type
- `fields[].semantic_type`: Semantic Type
- `fields[].table_id`: Table ID (number)
- `fields[].coercion_strategy`: Coercion Strategy
- `fields[].database_indexed`: Database Indexed
- `fields[].dimension_interestingness`: Dimension Interestingness (number)
- `fields[].name`: Name
- `fields[].fingerprint_version`: Fingerprint Version (number)
- `fields[].has_field_values`: Has Field Values
- `fields[].database_is_pk`: Database Is PK
- `fields[].caveats`: Caveats
- `fields[].fk_target_field_id`: FK Target Field ID (number)
- `fields[].updated_at`: Updated At (datetime)
- `fields[].custom_position`: Custom Position (number)
- `fields[].database_default`: Database Default
- `fields[].effective_type`: Effective Type
- `fields[].active`: Active (boolean)
- `fields[].parent_id`: Parent ID
- `fields[].id`: ID (number)
- `fields[].last_analyzed`: Last Analyzed
- `fields[].database_partitioned`: Database Partitioned
- `fields[].database_is_auto_increment`: Database Is Auto Increment (boolean)
- `fields[].json_unfolding`: JSON Unfolding (boolean)
- `fields[].position`: Position (number)
- `fields[].visibility_type`: Visibility Type
- `fields[].target`: Target
- `fields[].target.description`: Description
- `fields[].target.database_type`: Database Type
- `fields[].target.semantic_type`: Semantic Type
- `fields[].target.table_id`: Table ID (number)
- `fields[].target.coercion_strategy`: Coercion Strategy
- `fields[].target.database_indexed`: Database Indexed
- `fields[].target.dimension_interestingness`: Dimension Interestingness (number)
- `fields[].target.name`: Name
- `fields[].target.fingerprint_version`: Fingerprint Version (number)
- `fields[].target.has_field_values`: Has Field Values
- `fields[].target.database_is_pk`: Database Is PK
- `fields[].target.caveats`: Caveats
- `fields[].target.fk_target_field_id`: FK Target Field ID
- `fields[].target.updated_at`: Updated At (datetime)
- `fields[].target.custom_position`: Custom Position (number)
- `fields[].target.database_default`: Database Default
- `fields[].target.effective_type`: Effective Type
- `fields[].target.active`: Active (boolean)
- `fields[].target.parent_id`: Parent ID
- `fields[].target.id`: ID (number)
- `fields[].target.last_analyzed`: Last Analyzed
- `fields[].target.database_partitioned`: Database Partitioned
- `fields[].target.database_is_auto_increment`: Database Is Auto Increment (boolean)
- `fields[].target.json_unfolding`: JSON Unfolding (boolean)
- `fields[].target.position`: Position (number)
- `fields[].target.visibility_type`: Visibility Type
- `fields[].target.preview_display`: Preview Display (boolean)
- `fields[].target.database_is_generated`: Database Is Generated
- `fields[].target.data_sensitivity`: Data Sensitivity
- `fields[].target.display_name`: Display Name
- `fields[].target.database_position`: Database Position (number)
- `fields[].target.database_required`: Database Required (boolean)
- `fields[].target.database_is_nullable`: Database Is Nullable
- `fields[].target.created_at`: Created At (datetime)
- `fields[].target.base_type`: Base Type
- `fields[].target.points_of_interest`: Points Of Interest
- `fields[].preview_display`: Preview Display (boolean)
- `fields[].database_is_generated`: Database Is Generated
- `fields[].data_sensitivity`: Data Sensitivity
- `fields[].display_name`: Display Name
- `fields[].database_position`: Database Position (number)
- `fields[].database_required`: Database Required (boolean)
- `fields[].database_is_nullable`: Database Is Nullable
- `fields[].name_field`: Name Field
- `fields[].created_at`: Created At (datetime)
- `fields[].base_type`: Base Type
- `fields[].points_of_interest`: Points Of Interest
- `caveats`: Caveats
- `owner_email`: Owner Email
- `transform_id`: Transform ID
- `updated_at`: Updated At (datetime)
- `is_published`: Is Published (boolean)
- `owner_user_id`: Owner User ID
- `active`: Active (boolean)
- `id`: ID (number)
- `db_id`: DB ID (number)
- `archived_at`: Archived At
- `data_source`: Data Source
- `visibility_type`: Visibility Type
- `deactivated_at`: Deactivated At
- `data_authority`: Data Authority
- `is_upload`: Is Upload (boolean)
- `display_name`: Display Name
- `data_layer`: Data Layer
- `collection`: Collection
- `metrics`: Metrics
- `metrics[].description`: Description
- `metrics[].archived`: Archived (boolean)
- `metrics[].table_id`: Table ID (number)
- `metrics[].database_id`: Database ID (number)
- `metrics[].enable_embedding`: Enable Embedding (boolean)
- `metrics[].collection_id`: Collection ID (number)
- `metrics[].query_type`: Query Type
- `metrics[].name`: Name
- `metrics[].document_id`: Document ID
- `metrics[].last_used_at`: Last Used At (datetime)
- `metrics[].type`: Type
- `metrics[].creator_id`: Creator ID (number)
- `metrics[].updated_at`: Updated At (datetime)
- `metrics[].embedding_params`: Embedding Params
- `metrics[].cache_ttl`: Cache TTL
- `metrics[].dataset_query`: Dataset Query
- `metrics[].id`: ID (number)
- `metrics[].parameter_mappings`: Parameter Mappings
- `metrics[].display`: Display
- `metrics[].entity_id`: Entity ID
- `metrics[].parameters`: Parameters
- `metrics[].dashboard_id`: Dashboard ID
- `metrics[].created_at`: Created At (datetime)
- `metrics[].public_uuid`: Public UUID
- `created_at`: Created At (datetime)
- `estimated_row_count`: Estimated Row Count
- `points_of_interest`: Points Of Interest

### `metabase_get_table`

**Get Table.** Returns one table's settings (display name, description, visibility, schema, database). Use Get Table Metadata for its fields. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tableId` | number | yes |  | Table ID. Numeric ID of the table. Get it from List Tables, List Schema Tables or Search. |

Output fields:

- `description`: Description
- `entity_type`: Entity Type
- `schema`: Schema
- `is_writable`: Is Writable
- `database_require_filter`: Database Require Filter
- `db`: DB
- `db.description`: Description
- `db.features`: Features
- `db.timezone`: Timezone
- `db.auto_run_queries`: Auto Run Queries (boolean)
- `db.is_stub`: Is Stub (boolean)
- `db.name`: Name
- `db.caveats`: Caveats
- `db.creator_id`: Creator ID (number)
- `db.updated_at`: Updated At (datetime)
- `db.provider_name`: Provider Name
- `db.cache_ttl`: Cache TTL
- `db.id`: ID (number)
- `db.engine`: Engine
- `db.refingerprint`: Refingerprint
- `db.created_at`: Created At (datetime)
- `db.points_of_interest`: Points Of Interest
- `db.admin_details`: Admin Details
- `collection_id`: Collection ID
- `name`: Name
- `transform_target`: Transform Target (boolean)
- `caveats`: Caveats
- `owner_email`: Owner Email
- `transform_id`: Transform ID
- `updated_at`: Updated At (datetime)
- `pk_field`: PK Field (number)
- `is_published`: Is Published (boolean)
- `owner_user_id`: Owner User ID
- `active`: Active (boolean)
- `id`: ID (number)
- `db_id`: DB ID (number)
- `archived_at`: Archived At
- `data_source`: Data Source
- `visibility_type`: Visibility Type
- `deactivated_at`: Deactivated At
- `data_authority`: Data Authority
- `is_upload`: Is Upload (boolean)
- `display_name`: Display Name
- `data_layer`: Data Layer
- `collection`: Collection
- `created_at`: Created At (datetime)
- `estimated_row_count`: Estimated Row Count
- `points_of_interest`: Points Of Interest

### `metabase_get_timeline_event`

**Get Timeline Event.** Returns one timeline event with its name, timestamp, time zone and timeline. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | number | yes |  | Event ID. Numeric ID of the timeline event. Get it from Get Timeline (with events). |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `timezone`: Timezone
- `time_matters`: Time Matters (boolean)
- `name`: Name
- `timeline_id`: Timeline ID (number)
- `icon`: Icon
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `id`: ID (number)
- `timestamp`: Timestamp (datetime)
- `created_at`: Created At (datetime)

### `metabase_get_timeline`

**Get Timeline.** Returns one timeline, optionally with its events (each with an id for the event actions). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timelineId` | number | yes |  | Timeline ID. Numeric ID of the timeline. Get it from List Timelines. |
| `includeEvents` | boolean | no | `false` | Include Events. Also return each timeline's events. |
| `archived` | boolean | no | `false` | Archived. Return archived items instead of active ones. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `default`: Default (boolean)
- `collection_id`: Collection ID (number)
- `name`: Name
- `events`: Events
- `events[].description`: Description
- `events[].archived`: Archived (boolean)
- `events[].timezone`: Timezone
- `events[].creator`: Creator
- `events[].creator.email`: Email (email)
- `events[].creator.first_name`: First Name
- `events[].creator.is_data_analyst`: Is Data Analyst (boolean)
- `events[].creator.last_login`: Last Login
- `events[].creator.is_superuser`: Is Superuser (boolean)
- `events[].creator.id`: ID (number)
- `events[].creator.last_name`: Last Name
- `events[].creator.date_joined`: Date Joined (datetime)
- `events[].creator.common_name`: Common Name
- `events[].time_matters`: Time Matters (boolean)
- `events[].name`: Name
- `events[].timeline_id`: Timeline ID (number)
- `events[].icon`: Icon
- `events[].creator_id`: Creator ID (number)
- `events[].updated_at`: Updated At (datetime)
- `events[].id`: ID (number)
- `events[].timestamp`: Timestamp (datetime)
- `events[].created_at`: Created At (datetime)
- `icon`: Icon
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `id`: ID (number)
- `entity_id`: Entity ID
- `collection`: Collection
- `collection.description`: Description
- `collection.archived`: Archived (boolean)
- `collection.slug`: Slug
- `collection.name`: Name
- `collection.personal_owner_id`: Personal Owner ID
- `collection.type`: Type
- `collection.id`: ID (number)
- `collection.entity_id`: Entity ID
- `collection.location`: Location
- `collection.created_at`: Created At (datetime)
- `created_at`: Created At (datetime)

### `metabase_get_user`

**Get User.** Returns one user with email, name, admin status and group memberships. Reading another user needs an admin key. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | number | yes |  | User ID. Numeric ID of the Metabase user. Get it from List Users or Get Current User. |

Output fields:

- `email`: Email (email)
- `first_name`: First Name
- `is_data_analyst`: Is Data Analyst (boolean)
- `locale`: Locale
- `last_login`: Last Login
- `is_active`: Is Active (boolean)
- `user_group_memberships`: User Group Memberships
- `user_group_memberships[].id`: ID (number)
- `updated_at`: Updated At (datetime)
- `is_superuser`: Is Superuser (boolean)
- `id`: ID (number)
- `last_name`: Last Name
- `date_joined`: Date Joined (datetime)
- `common_name`: Common Name

### `metabase_list_actions`

**List Actions.** Lists Metabase actions (saved write operations on a model, run with Execute Action), optionally for one model. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `modelId` | number | no |  | Model ID. Only actions of this model (a card of type model), from List Cards. Empty = all. |

Output fields:

- `actions`: Actions
- `actions[].description`: Description
- `actions[].archived`: Archived (boolean)
- `actions[].creator`: Creator
- `actions[].creator.email`: Email (email)
- `actions[].creator.first_name`: First Name
- `actions[].creator.is_data_analyst`: Is Data Analyst (boolean)
- `actions[].creator.last_login`: Last Login
- `actions[].creator.is_superuser`: Is Superuser (boolean)
- `actions[].creator.id`: ID (number)
- `actions[].creator.last_name`: Last Name
- `actions[].creator.date_joined`: Date Joined (datetime)
- `actions[].creator.common_name`: Common Name
- `actions[].database_id`: Database ID (number)
- `actions[].name`: Name
- `actions[].type`: Type
- `actions[].creator_id`: Creator ID (number)
- `actions[].updated_at`: Updated At (datetime)
- `actions[].dataset_query`: Dataset Query
- `actions[].model_id`: Model ID (number)
- `actions[].id`: ID (number)
- `actions[].parameter_mappings`: Parameter Mappings
- `actions[].entity_id`: Entity ID
- `actions[].parameters`: Parameters
- `actions[].parameters[].id`: ID
- `actions[].parameters[].display-name`: Display Name
- `actions[].parameters[].target`: Target
- `actions[].parameters[].type`: Type
- `actions[].parameters[].required`: Required (boolean)
- `actions[].parameters[].is-auto-increment`: Is Auto Increment (boolean)
- `actions[].created_at`: Created At (datetime)
- `actions[].public_uuid`: Public UUID
- `actions[].kind`: Kind
- `count`: Count (number)

### `metabase_list_alerts`

**List Alerts.** Lists alerts on questions (cards), optionally for one card or creator, with their schedule, condition and recipients. Dashboard subscriptions are listed by List Dashboard Subscriptions. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cardId` | number | no |  | Card ID. Only alerts on this question, from List Cards. Empty = all. |
| `creatorId` | number | no |  | Creator ID. Only alerts created by this user, from List Users. Empty = all. |
| `includeInactive` | boolean | no | `false` | Include Inactive. Also return archived (inactive) alerts. |

Output fields:

- `alerts`: Alerts
- `alerts[].payload_id`: Payload ID (number)
- `alerts[].payload`: Payload
- `alerts[].payload.id`: ID (number)
- `alerts[].payload.card_id`: Card ID (number)
- `alerts[].payload.send_once`: Send Once (boolean)
- `alerts[].payload.send_condition`: Send Condition
- `alerts[].payload.created_at`: Created At (datetime)
- `alerts[].payload.updated_at`: Updated At (datetime)
- `alerts[].payload.disable_links`: Disable Links (boolean)
- `alerts[].payload.card`: Card
- `alerts[].creator`: Creator
- `alerts[].creator.email`: Email (email)
- `alerts[].creator.first_name`: First Name
- `alerts[].creator.is_data_analyst`: Is Data Analyst (boolean)
- `alerts[].creator.last_login`: Last Login
- `alerts[].creator.is_superuser`: Is Superuser (boolean)
- `alerts[].creator.id`: ID (number)
- `alerts[].creator.last_name`: Last Name
- `alerts[].creator.date_joined`: Date Joined (datetime)
- `alerts[].creator.common_name`: Common Name
- `alerts[].payload_type`: Payload Type
- `alerts[].handlers`: Handlers
- `alerts[].handlers[].template_id`: Template ID
- `alerts[].handlers[].channel_type`: Channel Type
- `alerts[].handlers[].channel`: Channel
- `alerts[].handlers[].template`: Template
- `alerts[].handlers[].recipients`: Recipients
- `alerts[].handlers[].channel_id`: Channel ID
- `alerts[].handlers[].updated_at`: Updated At (datetime)
- `alerts[].handlers[].notification_id`: Notification ID (number)
- `alerts[].handlers[].active`: Active (boolean)
- `alerts[].handlers[].id`: ID (number)
- `alerts[].handlers[].created_at`: Created At (datetime)
- `alerts[].creator_id`: Creator ID (number)
- `alerts[].subscriptions`: Subscriptions
- `alerts[].subscriptions[].id`: ID (number)
- `alerts[].subscriptions[].notification_id`: Notification ID (number)
- `alerts[].subscriptions[].type`: Type
- `alerts[].subscriptions[].event_name`: Event Name
- `alerts[].subscriptions[].created_at`: Created At (datetime)
- `alerts[].subscriptions[].cron_schedule`: Cron Schedule
- `alerts[].subscriptions[].ui_display_type`: Ui Display Type
- `alerts[].updated_at`: Updated At (datetime)
- `alerts[].active`: Active (boolean)
- `alerts[].id`: ID (number)
- `alerts[].created_at`: Created At (datetime)
- `count`: Count (number)

### `metabase_list_bookmarks`

**List Bookmarks.** Lists the items the connection's user has bookmarked (questions, dashboards, collections, documents). Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `bookmarks`: Bookmarks
- `bookmarks[].item_id`: Item ID (number)
- `bookmarks[].type`: Type
- `bookmarks[].name`: Name
- `bookmarks[].id`: ID
- `bookmarks[].description`: Description
- `bookmarks[].card_type`: Card Type
- `bookmarks[].display`: Display
- `count`: Count (number)

### `metabase_list_card_dashboards`

**List Card Dashboards.** Lists the dashboards a question (card) appears on. Use before changing or deleting a card to see what it affects. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cardId` | number | yes |  | Card ID. Numeric ID of the question (card or model). Get it from List Cards or Search. |

Output fields:

- `dashboards`: Dashboards
- `dashboards[].name`: Name
- `dashboards[].id`: ID (number)
- `dashboards[].enable_embedding`: Enable Embedding (boolean)
- `count`: Count (number)

### `metabase_list_card_parameter_values`

**List Card Parameter Values.** Returns the values a question's filter offers, so you can pass a valid value to Run Card Query. Use Search Card Parameter Values when the list is long. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cardId` | number | yes |  | Card ID. Numeric ID of the question (card or model). Get it from List Cards or Search. |
| `parameterId` | string | yes |  | Parameter ID. The filter parameter's `id` (not its slug), from the `parameters` list returned by Get Card or Get Dashboard. |

Output fields:

- `values`: Values
- `has_more_values`: Has More Values (boolean)

### `metabase_list_cards`

**List Cards.** Lists every saved question (card), model and metric the connection can see, optionally narrowed by a filter. Metabase returns the whole list in one call, so prefer Search to find a card by name in a large instance. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `filter` | string | no |  | Filter. Which cards to return. Empty = all non-archived cards. One of `"all"`, `"mine"`, `"bookmarked"`, `"archived"`, `"using_model"`. |
| `modelId` | number | no |  | Model ID. With filter "Using a model": the model card ID whose dependent questions to return. |

Output fields:

- `cards`: Cards
- `cards[].description`: Description
- `cards[].archived`: Archived (boolean)
- `cards[].table_id`: Table ID (number)
- `cards[].creator`: Creator
- `cards[].creator.email`: Email (email)
- `cards[].creator.first_name`: First Name
- `cards[].creator.is_data_analyst`: Is Data Analyst (boolean)
- `cards[].creator.last_login`: Last Login
- `cards[].creator.is_superuser`: Is Superuser (boolean)
- `cards[].creator.id`: ID (number)
- `cards[].creator.last_name`: Last Name
- `cards[].creator.date_joined`: Date Joined (datetime)
- `cards[].creator.common_name`: Common Name
- `cards[].database_id`: Database ID (number)
- `cards[].enable_embedding`: Enable Embedding (boolean)
- `cards[].collection_id`: Collection ID (number)
- `cards[].query_type`: Query Type
- `cards[].name`: Name
- `cards[].document_id`: Document ID
- `cards[].last_used_at`: Last Used At (datetime)
- `cards[].type`: Type
- `cards[].creator_id`: Creator ID (number)
- `cards[].updated_at`: Updated At (datetime)
- `cards[].embedding_params`: Embedding Params
- `cards[].cache_ttl`: Cache TTL
- `cards[].dataset_query`: Dataset Query
- `cards[].id`: ID (number)
- `cards[].parameter_mappings`: Parameter Mappings
- `cards[].display`: Display
- `cards[].entity_id`: Entity ID
- `cards[].collection`: Collection
- `cards[].collection.description`: Description
- `cards[].collection.archived`: Archived (boolean)
- `cards[].collection.slug`: Slug
- `cards[].collection.name`: Name
- `cards[].collection.personal_owner_id`: Personal Owner ID
- `cards[].collection.type`: Type
- `cards[].collection.id`: ID (number)
- `cards[].collection.entity_id`: Entity ID
- `cards[].collection.location`: Location
- `cards[].collection.created_at`: Created At (datetime)
- `cards[].parameters`: Parameters
- `cards[].dashboard_id`: Dashboard ID
- `cards[].created_at`: Created At (datetime)
- `cards[].public_uuid`: Public UUID
- `count`: Count (number)

### `metabase_list_collection_items`

**List Collection Items.** Lists what is inside a collection (questions, models, dashboards, sub-collections, snippets), one page at a time; leave Collection ID empty for the root. Use Offset with the returned total to page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | number | no |  | Collection ID. Numeric ID of the collection. Get it from List Collections. Empty = the root collection ("Our analytics"). |
| `models` | string | no |  | Item Type. Only return this type of item. Empty = all types. One of `"card"`, `"dataset"`, `"metric"`, `"dashboard"`, `"collection"`, `"snippet"`, `"timeline"`. |
| `archived` | string | no |  | Archived. Yes = only trashed items. Empty = active items. One of `true`, `false`. |
| `limit` | number | no | `50` | Limit. Maximum number of items to return. Defaults to 50. |
| `offset` | number | no |  | Offset. Number of items to skip, for the next page. Defaults to 0. |

Output fields:

- `total`: Total (number)
- `data`: Data
- `data[].description`: Description
- `data[].archived`: Archived (boolean)
- `data[].is_shared_tenant_collection`: Is Shared Tenant Collection (boolean)
- `data[].database_id`: Database ID (number)
- `data[].collection_id`: Collection ID (number)
- `data[].name`: Name
- `data[].last_used_at`: Last Used At (datetime)
- `data[].type`: Type
- `data[].here`: Here
- `data[].id`: ID (number)
- `data[].entity_id`: Entity ID
- `data[].location`: Location
- `data[].dashboard_id`: Dashboard ID
- `data[].model`: Model
- `data[].below`: Below
- `data[].is_tenant_dashboard`: Is Tenant Dashboard (boolean)
- `data[].moderated_status`: Moderated Status
- `data[].collection_namespace`: Collection Namespace
- `data[].fully_parameterized`: Fully Parameterized (boolean)
- `data[].dashboard`: Dashboard
- `data[].display`: Display
- `data[].table_id`: Table ID
- `data[].query_type`: Query Type
- `data[].personal_owner_id`: Personal Owner ID
- `data[].icon`: Icon
- `data[].dataset_query`: Dataset Query
- `data[].is_upload`: Is Upload
- `models`: Models
- `limit`: Limit (number)
- `offset`: Offset (number)

### `metabase_list_collection_timelines`

**List Collection Timelines.** Lists the timelines in one collection (empty Collection ID = the root collection), optionally with their events. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | number | no |  | Collection ID. Numeric ID of the collection. Get it from List Collections. Empty = the root collection ("Our analytics"). |
| `includeEvents` | boolean | no | `false` | Include Events. Also return each timeline's events. |
| `archived` | boolean | no | `false` | Archived. Return archived items instead of active ones. |

Output fields:

- `timelines`: Timelines
- `timelines[].description`: Description
- `timelines[].archived`: Archived (boolean)
- `timelines[].creator`: Creator
- `timelines[].creator.email`: Email (email)
- `timelines[].creator.first_name`: First Name
- `timelines[].creator.is_data_analyst`: Is Data Analyst (boolean)
- `timelines[].creator.last_login`: Last Login
- `timelines[].creator.is_superuser`: Is Superuser (boolean)
- `timelines[].creator.id`: ID (number)
- `timelines[].creator.last_name`: Last Name
- `timelines[].creator.date_joined`: Date Joined (datetime)
- `timelines[].creator.common_name`: Common Name
- `timelines[].default`: Default (boolean)
- `timelines[].collection_id`: Collection ID (number)
- `timelines[].name`: Name
- `timelines[].icon`: Icon
- `timelines[].creator_id`: Creator ID (number)
- `timelines[].updated_at`: Updated At (datetime)
- `timelines[].id`: ID (number)
- `timelines[].entity_id`: Entity ID
- `timelines[].collection`: Collection
- `timelines[].collection.name`: Name
- `timelines[].collection.id`: ID
- `timelines[].collection.description`: Description
- `timelines[].collection.archived`: Archived (boolean)
- `timelines[].collection.slug`: Slug
- `timelines[].collection.personal_owner_id`: Personal Owner ID
- `timelines[].collection.type`: Type
- `timelines[].collection.entity_id`: Entity ID
- `timelines[].collection.location`: Location
- `timelines[].collection.created_at`: Created At (datetime)
- `timelines[].created_at`: Created At (datetime)
- `timelines[].events`: Events
- `timelines[].events[].description`: Description
- `timelines[].events[].archived`: Archived (boolean)
- `timelines[].events[].timezone`: Timezone
- `timelines[].events[].creator`: Creator
- `timelines[].events[].time_matters`: Time Matters (boolean)
- `timelines[].events[].name`: Name
- `timelines[].events[].timeline_id`: Timeline ID (number)
- `timelines[].events[].icon`: Icon
- `timelines[].events[].creator_id`: Creator ID (number)
- `timelines[].events[].updated_at`: Updated At (datetime)
- `timelines[].events[].id`: ID (number)
- `timelines[].events[].timestamp`: Timestamp (datetime)
- `timelines[].events[].created_at`: Created At (datetime)
- `count`: Count (number)

### `metabase_list_collections`

**List Collections.** Lists the collections (folders) the connection can see, with their ids and locations. Use Get Collection Tree for the nested hierarchy, or List Collection Items for what is inside one. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `archived` | string | no |  | Archived. Yes = only trashed collections, No = only active ones. Empty = active ones. One of `true`, `false`. |
| `personalOnly` | string | no |  | Personal Only. Yes = only personal collections. Empty = all. One of `true`, `false`. |

Output fields:

- `collections`: Collections
- `collections[].name`: Name
- `collections[].parent_id`: Parent ID (number)
- `collections[].id`: ID
- `collections[].description`: Description
- `collections[].archived`: Archived (boolean)
- `collections[].slug`: Slug
- `collections[].personal_owner_id`: Personal Owner ID (number)
- `collections[].type`: Type
- `collections[].entity_id`: Entity ID
- `collections[].location`: Location
- `collections[].created_at`: Created At (datetime)
- `count`: Count (number)

### `metabase_list_dashboard_parameter_values`

**List Dashboard Parameter Values.** Returns the values a dashboard filter offers, so you can pass a valid value to Run Dashboard Card Query. Use Search Dashboard Parameter Values when the list is long. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dashboardId` | number | yes |  | Dashboard ID. Numeric ID of the dashboard. Get it from List Dashboards or Search. |
| `parameterId` | string | yes |  | Parameter ID. The filter parameter's `id` (not its slug), from the `parameters` list returned by Get Card or Get Dashboard. |

Output fields:

- `values`: Values
- `has_more_values`: Has More Values (boolean)

### `metabase_list_dashboard_subscriptions`

**List Dashboard Subscriptions.** Lists scheduled dashboard subscriptions (emails or Slack messages of a dashboard), optionally for one dashboard, with their schedule and recipients. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dashboardId` | number | no |  | Dashboard ID. Only subscriptions of this dashboard, from List Dashboards. Empty = all. |
| `archived` | string | no |  | Archived. Yes = only archived subscriptions. Empty = active ones. One of `true`, `false`. |

Output fields:

- `subscriptions`: Subscriptions
- `subscriptions[].archived`: Archived (boolean)
- `subscriptions[].creator`: Creator
- `subscriptions[].creator.email`: Email (email)
- `subscriptions[].creator.first_name`: First Name
- `subscriptions[].creator.is_data_analyst`: Is Data Analyst (boolean)
- `subscriptions[].creator.last_login`: Last Login
- `subscriptions[].creator.is_superuser`: Is Superuser (boolean)
- `subscriptions[].creator.id`: ID (number)
- `subscriptions[].creator.last_name`: Last Name
- `subscriptions[].creator.date_joined`: Date Joined (datetime)
- `subscriptions[].creator.common_name`: Common Name
- `subscriptions[].channels`: Channels
- `subscriptions[].channels[].schedule_type`: Schedule Type
- `subscriptions[].channels[].schedule_hour`: Schedule Hour (number)
- `subscriptions[].channels[].channel_type`: Channel Type
- `subscriptions[].channels[].schedule_frame`: Schedule Frame
- `subscriptions[].channels[].recipients`: Recipients
- `subscriptions[].channels[].channel_id`: Channel ID
- `subscriptions[].channels[].updated_at`: Updated At (datetime)
- `subscriptions[].channels[].pulse_id`: Pulse ID (number)
- `subscriptions[].channels[].id`: ID (number)
- `subscriptions[].channels[].schedule_day`: Schedule Day
- `subscriptions[].channels[].entity_id`: Entity ID
- `subscriptions[].channels[].enabled`: Enabled (boolean)
- `subscriptions[].channels[].created_at`: Created At (datetime)
- `subscriptions[].collection_id`: Collection ID (number)
- `subscriptions[].name`: Name
- `subscriptions[].creator_id`: Creator ID (number)
- `subscriptions[].updated_at`: Updated At (datetime)
- `subscriptions[].id`: ID (number)
- `subscriptions[].cards`: Cards
- `subscriptions[].cards[].description`: Description
- `subscriptions[].cards[].format_rows`: Format Rows (boolean)
- `subscriptions[].cards[].include_xls`: Include XLS (boolean)
- `subscriptions[].cards[].dashboard_card_id`: Dashboard Card ID (number)
- `subscriptions[].cards[].collection_id`: Collection ID (number)
- `subscriptions[].cards[].download_perms`: Download Perms
- `subscriptions[].cards[].name`: Name
- `subscriptions[].cards[].pivot_results`: Pivot Results (boolean)
- `subscriptions[].cards[].id`: ID (number)
- `subscriptions[].cards[].parameter_mappings`: Parameter Mappings
- `subscriptions[].cards[].include_csv`: Include CSV (boolean)
- `subscriptions[].cards[].display`: Display
- `subscriptions[].cards[].dashboard_id`: Dashboard ID (number)
- `subscriptions[].entity_id`: Entity ID
- `subscriptions[].skip_if_empty`: Skip If Empty (boolean)
- `subscriptions[].parameters`: Parameters
- `subscriptions[].disable_links`: Disable Links (boolean)
- `subscriptions[].dashboard_id`: Dashboard ID (number)
- `subscriptions[].created_at`: Created At (datetime)
- `count`: Count (number)

### `metabase_list_dashboards`

**List Dashboards.** Lists the dashboards the connection can see, optionally only your own or archived ones. Metabase returns the whole list in one call; use Search to find a dashboard by name. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `filter` | string | no |  | Filter. Which dashboards to return. Empty = all non-archived dashboards. One of `"all"`, `"mine"`, `"archived"`. |

Output fields:

- `dashboards`: Dashboards
- `dashboards[].description`: Description
- `dashboards[].archived`: Archived (boolean)
- `dashboards[].creator`: Creator
- `dashboards[].creator.email`: Email (email)
- `dashboards[].creator.first_name`: First Name
- `dashboards[].creator.is_data_analyst`: Is Data Analyst (boolean)
- `dashboards[].creator.last_login`: Last Login
- `dashboards[].creator.is_superuser`: Is Superuser (boolean)
- `dashboards[].creator.id`: ID (number)
- `dashboards[].creator.last_name`: Last Name
- `dashboards[].creator.date_joined`: Date Joined (datetime)
- `dashboards[].creator.common_name`: Common Name
- `dashboards[].enable_embedding`: Enable Embedding (boolean)
- `dashboards[].collection_id`: Collection ID (number)
- `dashboards[].name`: Name
- `dashboards[].caveats`: Caveats
- `dashboards[].creator_id`: Creator ID (number)
- `dashboards[].updated_at`: Updated At (datetime)
- `dashboards[].embedding_params`: Embedding Params
- `dashboards[].cache_ttl`: Cache TTL
- `dashboards[].id`: ID (number)
- `dashboards[].last_viewed_at`: Last Viewed At (datetime)
- `dashboards[].position`: Position
- `dashboards[].entity_id`: Entity ID
- `dashboards[].parameters`: Parameters
- `dashboards[].parameters[].id`: ID
- `dashboards[].parameters[].name`: Name
- `dashboards[].parameters[].required`: Required (boolean)
- `dashboards[].parameters[].sectionId`: Section ID
- `dashboards[].parameters[].slug`: Slug
- `dashboards[].parameters[].type`: Type
- `dashboards[].parameters[].default`: Default
- `dashboards[].parameters[].isMultiSelect`: Is Multi Select (boolean)
- `dashboards[].created_at`: Created At (datetime)
- `dashboards[].public_uuid`: Public UUID
- `dashboards[].points_of_interest`: Points Of Interest
- `count`: Count (number)

### `metabase_list_database_fields`

**List Database Fields.** Lists every field (column) of a connected database with its id, table and type. Field ids feed the field actions. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `databaseId` | number | yes |  | Database ID. Numeric ID of the connected database. Get it from List Databases. |

Output fields:

- `fields`: Fields
- `fields[].id`: ID (number)
- `fields[].name`: Name
- `fields[].display_name`: Display Name
- `fields[].base_type`: Base Type
- `fields[].semantic_type`: Semantic Type
- `fields[].table_name`: Table Name
- `fields[].table_id`: Table ID (number)
- `fields[].schema`: Schema
- `count`: Count (number)

### `metabase_list_database_schemas`

**List Database Schemas.** Lists the schema names in a connected database. Pass one to List Schema Tables. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `databaseId` | number | yes |  | Database ID. Numeric ID of the connected database. Get it from List Databases. |

Output fields:

- `schemas`: Schemas
- `count`: Count (number)

### `metabase_list_databases`

**List Databases.** Lists the data warehouses connected to Metabase with their ids and engines; optionally include each one's tables. Database ids feed Run Query, Create Card and the table actions. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `include` | string | no |  | Include. Also return each database's tables. Empty = databases only. One of `"tables"`. |

Output fields:

- `data`: Data
- `data[].description`: Description
- `data[].features`: Features
- `data[].timezone`: Timezone
- `data[].auto_run_queries`: Auto Run Queries (boolean)
- `data[].is_stub`: Is Stub (boolean)
- `data[].transforms_permissions`: Transforms Permissions
- `data[].name`: Name
- `data[].caveats`: Caveats
- `data[].tables`: Tables
- `data[].tables[].description`: Description
- `data[].tables[].entity_type`: Entity Type
- `data[].tables[].schema`: Schema
- `data[].tables[].is_writable`: Is Writable
- `data[].tables[].database_require_filter`: Database Require Filter
- `data[].tables[].collection_id`: Collection ID
- `data[].tables[].name`: Name
- `data[].tables[].transform_target`: Transform Target (boolean)
- `data[].tables[].caveats`: Caveats
- `data[].tables[].owner_email`: Owner Email
- `data[].tables[].transform_id`: Transform ID
- `data[].tables[].updated_at`: Updated At (datetime)
- `data[].tables[].is_published`: Is Published (boolean)
- `data[].tables[].owner_user_id`: Owner User ID
- `data[].tables[].active`: Active (boolean)
- `data[].tables[].id`: ID (number)
- `data[].tables[].db_id`: DB ID (number)
- `data[].tables[].archived_at`: Archived At
- `data[].tables[].data_source`: Data Source
- `data[].tables[].visibility_type`: Visibility Type
- `data[].tables[].deactivated_at`: Deactivated At
- `data[].tables[].data_authority`: Data Authority
- `data[].tables[].is_upload`: Is Upload (boolean)
- `data[].tables[].display_name`: Display Name
- `data[].tables[].data_layer`: Data Layer
- `data[].tables[].created_at`: Created At (datetime)
- `data[].tables[].estimated_row_count`: Estimated Row Count
- `data[].tables[].points_of_interest`: Points Of Interest
- `data[].creator_id`: Creator ID (number)
- `data[].updated_at`: Updated At (datetime)
- `data[].provider_name`: Provider Name
- `data[].native_permissions`: Native Permissions
- `data[].cache_ttl`: Cache TTL
- `data[].id`: ID (number)
- `data[].engine`: Engine
- `data[].refingerprint`: Refingerprint
- `data[].router_user_attribute`: Router User Attribute
- `data[].created_at`: Created At (datetime)
- `data[].points_of_interest`: Points Of Interest
- `data[].admin_details`: Admin Details
- `total`: Total (number)

### `metabase_list_documents`

**List Documents.** Lists Metabase documents (rich-text reports that can embed questions) with their ids and collections. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Items
- `items[].archived`: Archived (boolean)
- `items[].creator`: Creator
- `items[].creator.email`: Email (email)
- `items[].creator.first_name`: First Name
- `items[].creator.is_data_analyst`: Is Data Analyst (boolean)
- `items[].creator.last_login`: Last Login
- `items[].creator.is_superuser`: Is Superuser (boolean)
- `items[].creator.id`: ID (number)
- `items[].creator.last_name`: Last Name
- `items[].creator.date_joined`: Date Joined (datetime)
- `items[].creator.common_name`: Common Name
- `items[].collection_id`: Collection ID (number)
- `items[].name`: Name
- `items[].creator_id`: Creator ID (number)
- `items[].content_type`: Content Type
- `items[].updated_at`: Updated At (datetime)
- `items[].document`: Document
- `items[].document.type`: Type
- `items[].document.content`: Content
- `items[].id`: ID (number)
- `items[].is_placeholder`: Is Placeholder (boolean)
- `items[].last_viewed_at`: Last Viewed At (datetime)
- `items[].entity_id`: Entity ID
- `items[].exploration_id`: Exploration ID
- `items[].created_at`: Created At (datetime)
- `items[].public_uuid`: Public UUID

### `metabase_list_field_values`

**List Field Values.** Returns the distinct values Metabase cached for a field (used by filter dropdowns), with display remappings. Empty when the field is not set to list values. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldId` | number | yes |  | Field ID. Numeric ID of the field (column). Get it from Get Table Metadata or List Database Fields. |

Output fields:

- `values`: Values
- `field_id`: Field ID (number)
- `has_more_values`: Has More Values (boolean)

### `metabase_list_glossary_entries`

**List Glossary Entries.** Lists the business glossary: terms and their definitions, with ids. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `data`: Data
- `data[].id`: ID (number)
- `data[].term`: Term
- `data[].definition`: Definition
- `data[].created_at`: Created At (datetime)
- `data[].updated_at`: Updated At (datetime)
- `data[].creator_id`: Creator ID (number)
- `data[].entity_id`: Entity ID
- `data[].creator`: Creator
- `data[].creator.email`: Email (email)
- `data[].creator.first_name`: First Name
- `data[].creator.is_data_analyst`: Is Data Analyst (boolean)
- `data[].creator.last_login`: Last Login
- `data[].creator.is_superuser`: Is Superuser (boolean)
- `data[].creator.id`: ID (number)
- `data[].creator.last_name`: Last Name
- `data[].creator.date_joined`: Date Joined (datetime)
- `data[].creator.common_name`: Common Name

### `metabase_list_groups`

**List Groups.** Lists permission groups with their ids and member counts. Needs an admin key. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `groups`: Groups
- `groups[].id`: ID (number)
- `groups[].name`: Name
- `groups[].entity_id`: Entity ID
- `groups[].magic_group_type`: Magic Group Type
- `groups[].member_count`: Member Count (number)
- `count`: Count (number)

### `metabase_list_popular_items`

**List Popular Items.** Lists the most popular questions, dashboards and collections in the instance by recent views. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `popular_items`: Popular Items
- `popular_items[].id`: ID (number)
- `popular_items[].name`: Name
- `popular_items[].description`: Description
- `popular_items[].model`: Model
- `popular_items[].timestamp`: Timestamp (datetime)
- `popular_items[].moderated_status`: Moderated Status
- `popular_items[].parent_collection`: Parent Collection
- `popular_items[].parent_collection.id`: ID
- `popular_items[].parent_collection.name`: Name
- `popular_items[].database_id`: Database ID
- `popular_items[].dashboard`: Dashboard
- `popular_items[].dataset_query`: Dataset Query
- `popular_items[].display`: Display
- `popular_items[].entity_id`: Entity ID
- `popular_items[].table_schema`: Table Schema
- `popular_items[].database`: Database
- `popular_items[].database.id`: ID (number)
- `popular_items[].database.name`: Name
- `popular_items[].display_name`: Display Name

### `metabase_list_recent_views`

**List Recent Views.** Lists the items the connection's user viewed recently, newest first. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `recents`: Recents
- `recents[].id`: ID (number)
- `recents[].name`: Name
- `recents[].description`: Description
- `recents[].model`: Model
- `recents[].timestamp`: Timestamp (datetime)
- `recents[].parent_collection`: Parent Collection
- `recents[].parent_collection.id`: ID
- `recents[].parent_collection.name`: Name
- `recents[].moderated_status`: Moderated Status
- `recents[].database_id`: Database ID (number)
- `recents[].dashboard`: Dashboard
- `recents[].dataset_query`: Dataset Query
- `recents[].display`: Display
- `recents[].entity_id`: Entity ID
- `recents[].collection_type`: Collection Type
- `recents[].table_schema`: Table Schema
- `recents[].database`: Database
- `recents[].database.id`: ID (number)
- `recents[].database.name`: Name
- `recents[].display_name`: Display Name

### `metabase_list_revisions`

**List Revisions.** Lists the revision history of a question, dashboard, document or segment: who changed what and when, with revision ids for Revert Revision. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entity` | string | yes |  | Item Type. One of `"card"`, `"dashboard"`, `"document"`, `"segment"`. |
| `entityId` | number | yes |  | Item ID. Numeric ID of the item. |

Output fields:

- `revisions`: Revisions
- `revisions[].description`: Description
- `revisions[].most_recent`: Most Recent (boolean)
- `revisions[].is_creation`: Is Creation (boolean)
- `revisions[].id`: ID (number)
- `revisions[].is_reversion`: Is Reversion (boolean)
- `revisions[].has_multiple_changes`: Has Multiple Changes (boolean)
- `revisions[].timestamp`: Timestamp (datetime)
- `revisions[].user`: User
- `revisions[].user.id`: ID (number)
- `revisions[].user.first_name`: First Name
- `revisions[].user.last_name`: Last Name
- `revisions[].user.common_name`: Common Name
- `revisions[].message`: Message
- `revisions[].diff`: Diff
- `revisions[].diff.before`: Before
- `revisions[].diff.after`: After
- `revisions[].diff.definition`: Definition
- `revisions[].diff.description`: Description
- `revisions[].diff.name`: Name
- `count`: Count (number)

### `metabase_list_schema_tables`

**List Schema Tables.** Lists the tables in one schema of a connected database, with their ids. Get schema names from List Database Schemas. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `databaseId` | number | yes |  | Database ID. Numeric ID of the connected database. Get it from List Databases. |
| `schema` | string | yes |  | Schema. Schema name, e.g. "public", from List Database Schemas. |

Output fields:

- `tables`: Tables
- `tables[].description`: Description
- `tables[].entity_type`: Entity Type
- `tables[].schema`: Schema
- `tables[].is_writable`: Is Writable (boolean)
- `tables[].database_require_filter`: Database Require Filter
- `tables[].collection_id`: Collection ID
- `tables[].name`: Name
- `tables[].transform_target`: Transform Target (boolean)
- `tables[].caveats`: Caveats
- `tables[].owner_email`: Owner Email
- `tables[].transform_id`: Transform ID
- `tables[].updated_at`: Updated At (datetime)
- `tables[].is_published`: Is Published (boolean)
- `tables[].owner_user_id`: Owner User ID
- `tables[].active`: Active (boolean)
- `tables[].id`: ID (number)
- `tables[].db_id`: DB ID (number)
- `tables[].archived_at`: Archived At
- `tables[].data_source`: Data Source
- `tables[].visibility_type`: Visibility Type
- `tables[].deactivated_at`: Deactivated At
- `tables[].data_authority`: Data Authority
- `tables[].is_upload`: Is Upload (boolean)
- `tables[].display_name`: Display Name
- `tables[].data_layer`: Data Layer
- `tables[].created_at`: Created At (datetime)
- `tables[].estimated_row_count`: Estimated Row Count
- `tables[].points_of_interest`: Points Of Interest
- `count`: Count (number)

### `metabase_list_segments`

**List Segments.** Lists segments: named, reusable filter definitions on a table, with their ids and table ids. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `segments`: Segments
- `segments[].id`: ID (number)
- `segments[].name`: Name
- `segments[].table_id`: Table ID (number)
- `segments[].description`: Description
- `segments[].definition`: Definition
- `segments[].archived`: Archived (boolean)
- `count`: Count (number)

### `metabase_list_snippets`

**List Snippets.** Lists reusable SQL snippets (referenced in SQL as {{snippet: Name}}) with their ids and content. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `archived` | boolean | no | `false` | Archived. Return archived snippets instead of active ones. |

Output fields:

- `snippets`: Snippets
- `snippets[].description`: Description
- `snippets[].archived`: Archived (boolean)
- `snippets[].creator`: Creator
- `snippets[].creator.email`: Email (email)
- `snippets[].creator.first_name`: First Name
- `snippets[].creator.is_data_analyst`: Is Data Analyst (boolean)
- `snippets[].creator.last_login`: Last Login
- `snippets[].creator.is_superuser`: Is Superuser (boolean)
- `snippets[].creator.id`: ID (number)
- `snippets[].creator.last_name`: Last Name
- `snippets[].creator.date_joined`: Date Joined (datetime)
- `snippets[].creator.common_name`: Common Name
- `snippets[].content`: Content
- `snippets[].collection_id`: Collection ID
- `snippets[].name`: Name
- `snippets[].creator_id`: Creator ID (number)
- `snippets[].updated_at`: Updated At (datetime)
- `snippets[].id`: ID (number)
- `snippets[].entity_id`: Entity ID
- `snippets[].template_tags`: Template Tags
- `snippets[].created_at`: Created At (datetime)
- `count`: Count (number)

### `metabase_list_table_foreign_keys`

**List Table Foreign Keys.** Lists the foreign keys in other tables that reference this table, with origin and destination field ids, to plan joins. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tableId` | number | yes |  | Table ID. Numeric ID of the table. Get it from List Tables, List Schema Tables or Search. |

Output fields:

- `foreignKeys`: Foreign Keys
- `foreignKeys[].relationship`: Relationship
- `foreignKeys[].origin_id`: Origin ID (number)
- `foreignKeys[].origin`: Origin
- `foreignKeys[].origin.description`: Description
- `foreignKeys[].origin.database_type`: Database Type
- `foreignKeys[].origin.semantic_type`: Semantic Type
- `foreignKeys[].origin.table_id`: Table ID (number)
- `foreignKeys[].origin.coercion_strategy`: Coercion Strategy
- `foreignKeys[].origin.table`: Table
- `foreignKeys[].origin.database_indexed`: Database Indexed
- `foreignKeys[].origin.dimension_interestingness`: Dimension Interestingness
- `foreignKeys[].origin.name`: Name
- `foreignKeys[].origin.fingerprint_version`: Fingerprint Version (number)
- `foreignKeys[].origin.has_field_values`: Has Field Values
- `foreignKeys[].origin.database_is_pk`: Database Is PK
- `foreignKeys[].origin.caveats`: Caveats
- `foreignKeys[].origin.fk_target_field_id`: FK Target Field ID (number)
- `foreignKeys[].origin.updated_at`: Updated At (datetime)
- `foreignKeys[].origin.custom_position`: Custom Position (number)
- `foreignKeys[].origin.database_default`: Database Default
- `foreignKeys[].origin.effective_type`: Effective Type
- `foreignKeys[].origin.active`: Active (boolean)
- `foreignKeys[].origin.parent_id`: Parent ID
- `foreignKeys[].origin.id`: ID (number)
- `foreignKeys[].origin.last_analyzed`: Last Analyzed
- `foreignKeys[].origin.database_partitioned`: Database Partitioned
- `foreignKeys[].origin.database_is_auto_increment`: Database Is Auto Increment (boolean)
- `foreignKeys[].origin.json_unfolding`: JSON Unfolding (boolean)
- `foreignKeys[].origin.position`: Position (number)
- `foreignKeys[].origin.visibility_type`: Visibility Type
- `foreignKeys[].origin.preview_display`: Preview Display (boolean)
- `foreignKeys[].origin.database_is_generated`: Database Is Generated
- `foreignKeys[].origin.data_sensitivity`: Data Sensitivity
- `foreignKeys[].origin.display_name`: Display Name
- `foreignKeys[].origin.database_position`: Database Position (number)
- `foreignKeys[].origin.database_required`: Database Required (boolean)
- `foreignKeys[].origin.database_is_nullable`: Database Is Nullable
- `foreignKeys[].origin.created_at`: Created At (datetime)
- `foreignKeys[].origin.base_type`: Base Type
- `foreignKeys[].origin.points_of_interest`: Points Of Interest
- `foreignKeys[].destination_id`: Destination ID (number)
- `foreignKeys[].destination`: Destination
- `foreignKeys[].destination.description`: Description
- `foreignKeys[].destination.database_type`: Database Type
- `foreignKeys[].destination.semantic_type`: Semantic Type
- `foreignKeys[].destination.table_id`: Table ID (number)
- `foreignKeys[].destination.coercion_strategy`: Coercion Strategy
- `foreignKeys[].destination.table`: Table
- `foreignKeys[].destination.database_indexed`: Database Indexed
- `foreignKeys[].destination.dimension_interestingness`: Dimension Interestingness (number)
- `foreignKeys[].destination.name`: Name
- `foreignKeys[].destination.fingerprint_version`: Fingerprint Version (number)
- `foreignKeys[].destination.has_field_values`: Has Field Values
- `foreignKeys[].destination.database_is_pk`: Database Is PK
- `foreignKeys[].destination.caveats`: Caveats
- `foreignKeys[].destination.fk_target_field_id`: FK Target Field ID
- `foreignKeys[].destination.updated_at`: Updated At (datetime)
- `foreignKeys[].destination.custom_position`: Custom Position (number)
- `foreignKeys[].destination.database_default`: Database Default
- `foreignKeys[].destination.effective_type`: Effective Type
- `foreignKeys[].destination.active`: Active (boolean)
- `foreignKeys[].destination.parent_id`: Parent ID
- `foreignKeys[].destination.id`: ID (number)
- `foreignKeys[].destination.last_analyzed`: Last Analyzed
- `foreignKeys[].destination.database_partitioned`: Database Partitioned
- `foreignKeys[].destination.database_is_auto_increment`: Database Is Auto Increment (boolean)
- `foreignKeys[].destination.json_unfolding`: JSON Unfolding (boolean)
- `foreignKeys[].destination.position`: Position (number)
- `foreignKeys[].destination.visibility_type`: Visibility Type
- `foreignKeys[].destination.preview_display`: Preview Display (boolean)
- `foreignKeys[].destination.database_is_generated`: Database Is Generated
- `foreignKeys[].destination.data_sensitivity`: Data Sensitivity
- `foreignKeys[].destination.display_name`: Display Name
- `foreignKeys[].destination.database_position`: Database Position (number)
- `foreignKeys[].destination.database_required`: Database Required (boolean)
- `foreignKeys[].destination.database_is_nullable`: Database Is Nullable
- `foreignKeys[].destination.created_at`: Created At (datetime)
- `foreignKeys[].destination.base_type`: Base Type
- `foreignKeys[].destination.points_of_interest`: Points Of Interest
- `count`: Count (number)

### `metabase_list_tables`

**List Tables.** Lists the tables Metabase knows about across all databases, with ids, schemas and database ids, optionally matching a name. Metabase returns the whole list in one call; use List Schema Tables to narrow by schema. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `term` | string | no |  | Name Contains. Only tables whose name matches this text. Empty = all tables. |

Output fields:

- `tables`: Tables
- `tables[].description`: Description
- `tables[].entity_type`: Entity Type
- `tables[].schema`: Schema
- `tables[].is_writable`: Is Writable
- `tables[].database_require_filter`: Database Require Filter
- `tables[].db`: DB
- `tables[].db.description`: Description
- `tables[].db.features`: Features
- `tables[].db.timezone`: Timezone
- `tables[].db.auto_run_queries`: Auto Run Queries (boolean)
- `tables[].db.is_stub`: Is Stub (boolean)
- `tables[].db.name`: Name
- `tables[].db.caveats`: Caveats
- `tables[].db.creator_id`: Creator ID (number)
- `tables[].db.updated_at`: Updated At (datetime)
- `tables[].db.provider_name`: Provider Name
- `tables[].db.cache_ttl`: Cache TTL
- `tables[].db.id`: ID (number)
- `tables[].db.engine`: Engine
- `tables[].db.refingerprint`: Refingerprint
- `tables[].db.created_at`: Created At (datetime)
- `tables[].db.points_of_interest`: Points Of Interest
- `tables[].db.admin_details`: Admin Details
- `tables[].collection_id`: Collection ID
- `tables[].name`: Name
- `tables[].transform_target`: Transform Target (boolean)
- `tables[].caveats`: Caveats
- `tables[].owner_email`: Owner Email
- `tables[].transform_id`: Transform ID
- `tables[].updated_at`: Updated At (datetime)
- `tables[].is_published`: Is Published (boolean)
- `tables[].owner_user_id`: Owner User ID
- `tables[].active`: Active (boolean)
- `tables[].id`: ID (number)
- `tables[].db_id`: DB ID (number)
- `tables[].archived_at`: Archived At
- `tables[].data_source`: Data Source
- `tables[].visibility_type`: Visibility Type
- `tables[].deactivated_at`: Deactivated At
- `tables[].data_authority`: Data Authority
- `tables[].is_upload`: Is Upload (boolean)
- `tables[].display_name`: Display Name
- `tables[].data_layer`: Data Layer
- `tables[].created_at`: Created At (datetime)
- `tables[].estimated_row_count`: Estimated Row Count
- `tables[].points_of_interest`: Points Of Interest
- `count`: Count (number)

### `metabase_list_timelines`

**List Timelines.** Lists event timelines (the annotations shown on time-series charts), optionally with their events. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `includeEvents` | boolean | no | `false` | Include Events. Also return each timeline's events. |
| `archived` | boolean | no | `false` | Archived. Return archived items instead of active ones. |

Output fields:

- `timelines`: Timelines
- `timelines[].description`: Description
- `timelines[].archived`: Archived (boolean)
- `timelines[].creator`: Creator
- `timelines[].creator.email`: Email (email)
- `timelines[].creator.first_name`: First Name
- `timelines[].creator.is_data_analyst`: Is Data Analyst (boolean)
- `timelines[].creator.last_login`: Last Login
- `timelines[].creator.is_superuser`: Is Superuser (boolean)
- `timelines[].creator.id`: ID (number)
- `timelines[].creator.last_name`: Last Name
- `timelines[].creator.date_joined`: Date Joined (datetime)
- `timelines[].creator.common_name`: Common Name
- `timelines[].default`: Default (boolean)
- `timelines[].collection_id`: Collection ID (number)
- `timelines[].name`: Name
- `timelines[].icon`: Icon
- `timelines[].creator_id`: Creator ID (number)
- `timelines[].updated_at`: Updated At (datetime)
- `timelines[].id`: ID (number)
- `timelines[].entity_id`: Entity ID
- `timelines[].collection`: Collection
- `timelines[].collection.description`: Description
- `timelines[].collection.archived`: Archived (boolean)
- `timelines[].collection.slug`: Slug
- `timelines[].collection.name`: Name
- `timelines[].collection.personal_owner_id`: Personal Owner ID
- `timelines[].collection.type`: Type
- `timelines[].collection.id`: ID
- `timelines[].collection.entity_id`: Entity ID
- `timelines[].collection.location`: Location
- `timelines[].collection.created_at`: Created At (datetime)
- `timelines[].created_at`: Created At (datetime)
- `timelines[].events`: Events
- `timelines[].events[].description`: Description
- `timelines[].events[].archived`: Archived (boolean)
- `timelines[].events[].timezone`: Timezone
- `timelines[].events[].creator`: Creator
- `timelines[].events[].time_matters`: Time Matters (boolean)
- `timelines[].events[].name`: Name
- `timelines[].events[].timeline_id`: Timeline ID (number)
- `timelines[].events[].icon`: Icon
- `timelines[].events[].creator_id`: Creator ID (number)
- `timelines[].events[].updated_at`: Updated At (datetime)
- `timelines[].events[].id`: ID (number)
- `timelines[].events[].timestamp`: Timestamp (datetime)
- `timelines[].events[].created_at`: Created At (datetime)
- `count`: Count (number)

### `metabase_list_users`

**List Users.** Lists users with their ids, emails and status, one page at a time, optionally matching a name or email or limited to one group. Needs an admin key to see other users. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Search Text. Match against name or email. Empty = all users. |
| `groupId` | number | no |  | Group ID. Only members of this group, from List Groups. Empty = all groups. |
| `includeDeactivated` | boolean | no | `false` | Include Deactivated. Also return deactivated users. |
| `limit` | number | no | `50` | Limit. Maximum number of items to return. Defaults to 50. |
| `offset` | number | no |  | Offset. Number of items to skip, for the next page. Defaults to 0. |

Output fields:

- `data`: Data
- `data[].email`: Email (email)
- `data[].first_name`: First Name
- `data[].is_data_analyst`: Is Data Analyst (boolean)
- `data[].locale`: Locale
- `data[].last_login`: Last Login (datetime)
- `data[].is_active`: Is Active (boolean)
- `data[].updated_at`: Updated At (datetime)
- `data[].group_ids`: Group IDs
- `data[].is_superuser`: Is Superuser (boolean)
- `data[].id`: ID (number)
- `data[].last_name`: Last Name
- `data[].date_joined`: Date Joined (datetime)
- `data[].common_name`: Common Name
- `total`: Total (number)
- `limit`: Limit (number)
- `offset`: Offset (number)

### `metabase_move_cards`

**Move Cards.** Moves one or more questions (cards) into a collection, or into a dashboard, in one call. Set exactly one of Collection ID or Dashboard ID. Re-running converges on the same placement. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cardIds` | array | yes |  | Card IDs. Numeric IDs of the cards to move, from List Cards or Search. |
| `collectionId` | number | no |  | Collection ID. Target collection ID, from List Collections. |
| `dashboardId` | number | no |  | Dashboard ID. Target dashboard ID, from List Dashboards. |

Output fields:

- `status`: Status

### `metabase_reactivate_user`

**Reactivate User.** Restores a deactivated user's access. Fails if the user is already active. Needs an admin key. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | number | yes |  | User ID. Numeric ID of the Metabase user. Get it from List Users or Get Current User. |

Output fields:

- `email`: Email (email)
- `first_name`: First Name
- `is_data_analyst`: Is Data Analyst (boolean)
- `locale`: Locale
- `last_login`: Last Login
- `is_active`: Is Active (boolean)
- `updated_at`: Updated At (datetime)
- `is_superuser`: Is Superuser (boolean)
- `id`: ID (number)
- `last_name`: Last Name
- `date_joined`: Date Joined (datetime)
- `common_name`: Common Name

### `metabase_remove_group_member`

**Remove Group Member.** Removes one group membership. Takes the membership id (from the members of Get Group), not the user id. Needs an admin key. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `membershipId` | number | yes |  | Membership ID. The membership_id of the member in Get Group, not the user id. |

Output fields:

- `removed`: Removed (boolean)
- `membershipId`: Membership ID (number)

### `metabase_rescan_database_field_values`

**Rescan Database Field Values.** Starts a background rescan of the distinct values Metabase caches for filter dropdowns across a database; returns before it finishes. Needs an admin key. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `databaseId` | number | yes |  | Database ID. Numeric ID of the connected database. Get it from List Databases. |

Output fields:

- `status`: Status

### `metabase_rescan_field_values`

**Rescan Field Values.** Rescans the distinct values Metabase caches for one field's filter dropdown. Needs an admin key. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldId` | number | yes |  | Field ID. Numeric ID of the field (column). Get it from Get Table Metadata or List Database Fields. |

Output fields:

- `status`: Status

### `metabase_rescan_table_field_values`

**Rescan Table Field Values.** Starts a background rescan of the distinct values Metabase caches for the table's filter dropdowns; returns before it finishes. Needs an admin key. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tableId` | number | yes |  | Table ID. Numeric ID of the table. Get it from List Tables, List Schema Tables or Search. |

Output fields:

- `status`: Status

### `metabase_revert_revision`

**Revert Revision.** Restores a question, dashboard, document or segment to an earlier revision from List Revisions. The revert is itself recorded as a new revision. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entity` | string | yes |  | Item Type. One of `"card"`, `"dashboard"`, `"document"`, `"segment"`. |
| `entityId` | number | yes |  | Item ID. Numeric ID of the item. |
| `revisionId` | number | yes |  | Revision ID. The revision to restore, from List Revisions. |

Output fields:

- `description`: Description
- `most_recent`: Most Recent (boolean)
- `is_creation`: Is Creation (boolean)
- `id`: ID (number)
- `is_reversion`: Is Reversion (boolean)
- `has_multiple_changes`: Has Multiple Changes (boolean)
- `timestamp`: Timestamp (datetime)
- `user`: User
- `user.id`: ID (number)
- `user.first_name`: First Name
- `user.last_name`: Last Name
- `user.common_name`: Common Name
- `message`: Message
- `diff`: Diff
- `diff.before`: Before
- `diff.before.name`: Name
- `diff.after`: After
- `diff.after.name`: Name

### `metabase_run_card_query`

**Run Card Query.** Runs a saved question (card) and returns its rows and columns. Filters are passed by parameter slug, from the `parameters` of Get Card; an unknown slug fails the call. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cardId` | number | yes |  | Card ID. Numeric ID of the question (card or model). Get it from List Cards or Search. |
| `parameters` | object | no |  | Parameters. Filter values keyed by parameter slug, e.g. {"category": "Gizmo"}. Empty = no filters. |
| `ignoreCache` | boolean | no | `false` | Ignore Cache. Re-run the query instead of returning a cached result. |

Output fields:

- `data`: Data
- `data.rows`: Rows
- `data.cols`: Cols
- `data.cols[].database_type`: Database Type
- `data.cols[].lib/deduplicated-name`: Lib Deduplicated Name
- `data.cols[].lib/original-name`: Lib Original Name
- `data.cols[].name`: Name
- `data.cols[].lib/source`: Lib Source
- `data.cols[].lib/source-column-alias`: Lib Source Column Alias
- `data.cols[].source`: Source
- `data.cols[].field_ref`: Field Ref
- `data.cols[].effective_type`: Effective Type
- `data.cols[].lib/desired-column-alias`: Lib Desired Column Alias
- `data.cols[].display_name`: Display Name
- `data.cols[].base_type`: Base Type
- `data.native_form`: Native Form
- `data.results_timezone`: Results Timezone
- `cached`: Cached
- `database_id`: Database ID (number)
- `started_at`: Started At (datetime)
- `status`: Status
- `context`: Context
- `row_count`: Row Count (number)
- `running_time`: Running Time (number)

### `metabase_run_dashboard_card_query`

**Run Dashboard Card Query.** Runs one card as it appears on a dashboard and returns its rows, applying dashboard filter values by slug (from the `parameters` of Get Dashboard); an unknown slug fails the call. Get the dashcard id and card id from Get Dashboard. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dashboardId` | number | yes |  | Dashboard ID. Numeric ID of the dashboard. Get it from List Dashboards or Search. |
| `dashcardId` | number | yes |  | Dashcard ID. The `id` of the card's entry in `dashcards` from Get Dashboard (not the card id). |
| `cardId` | number | yes |  | Card ID. The `card_id` of the same dashcard, from Get Dashboard. |
| `parameters` | object | no |  | Parameters. Dashboard filter values keyed by parameter slug, e.g. {"category": "Gizmo"}. Empty = no filters. |

Output fields:

- `data`: Data
- `data.rows`: Rows
- `data.cols`: Cols
- `data.cols[].description`: Description
- `data.cols[].database_type`: Database Type
- `data.cols[].semantic_type`: Semantic Type
- `data.cols[].table_id`: Table ID (number)
- `data.cols[].lib/deduplicated-name`: Lib Deduplicated Name
- `data.cols[].lib/original-name`: Lib Original Name
- `data.cols[].name`: Name
- `data.cols[].lib/source`: Lib Source
- `data.cols[].lib/source-column-alias`: Lib Source Column Alias
- `data.cols[].lib/original-display-name`: Lib Original Display Name
- `data.cols[].source`: Source
- `data.cols[].field_ref`: Field Ref
- `data.cols[].effective_type`: Effective Type
- `data.cols[].active`: Active (boolean)
- `data.cols[].id`: ID (number)
- `data.cols[].lib/desired-column-alias`: Lib Desired Column Alias
- `data.cols[].position`: Position (number)
- `data.cols[].visibility_type`: Visibility Type
- `data.cols[].display_name`: Display Name
- `data.cols[].base_type`: Base Type
- `data.native_form`: Native Form
- `data.results_timezone`: Results Timezone
- `cached`: Cached
- `database_id`: Database ID (number)
- `started_at`: Started At (datetime)
- `status`: Status
- `context`: Context
- `row_count`: Row Count (number)
- `running_time`: Running Time (number)

### `metabase_run_query`

**Run Query.** Runs a query without saving it and returns rows and columns. For SQL use a native query; get database ids from List Databases. SQL can write to the database, and repeating a call repeats the write. Results are capped by Metabase (2,000 rows by default). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `datasetQuery` | JSON | yes |  | Dataset Query. SQL example: {"database": 1, "type": "native", "native": {"query": "SELECT * FROM orders LIMIT 10"}}. MBQL example: {"database": 1, "type": "query", "query": {"source-table": 2, "limit": 10}}. |

Output fields:

- `data`: Data
- `data.rows`: Rows
- `data.cols`: Cols
- `data.cols[].description`: Description
- `data.cols[].database_type`: Database Type
- `data.cols[].semantic_type`: Semantic Type
- `data.cols[].table_id`: Table ID (number)
- `data.cols[].lib/deduplicated-name`: Lib Deduplicated Name
- `data.cols[].lib/original-name`: Lib Original Name
- `data.cols[].name`: Name
- `data.cols[].lib/source`: Lib Source
- `data.cols[].lib/source-column-alias`: Lib Source Column Alias
- `data.cols[].lib/original-display-name`: Lib Original Display Name
- `data.cols[].source`: Source
- `data.cols[].field_ref`: Field Ref
- `data.cols[].effective_type`: Effective Type
- `data.cols[].active`: Active (boolean)
- `data.cols[].id`: ID (number)
- `data.cols[].lib/desired-column-alias`: Lib Desired Column Alias
- `data.cols[].position`: Position (number)
- `data.cols[].visibility_type`: Visibility Type
- `data.cols[].display_name`: Display Name
- `data.cols[].base_type`: Base Type
- `data.cols[].lib/external-remap`: Lib External Remap
- `data.cols[].fk_target_field_id`: FK Target Field ID (number)
- `data.cols[].remapped_to`: Remapped To
- `data.cols[].options`: Options
- `data.cols[].remapped_from`: Remapped From
- `data.cols[].fk_field_id`: FK Field ID (number)
- `data.native_form`: Native Form
- `data.results_timezone`: Results Timezone
- `cached`: Cached
- `database_id`: Database ID (number)
- `started_at`: Started At (datetime)
- `status`: Status
- `context`: Context
- `row_count`: Row Count (number)
- `running_time`: Running Time (number)

### `metabase_search_card_parameter_values`

**Search Card Parameter Values.** Returns a question's filter values that match a search text. Use it instead of List Card Parameter Values when the filter has many values. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cardId` | number | yes |  | Card ID. Numeric ID of the question (card or model). Get it from List Cards or Search. |
| `parameterId` | string | yes |  | Parameter ID. The filter parameter's `id` (not its slug), from the `parameters` list returned by Get Card or Get Dashboard. |
| `query` | string | yes |  | Search Text. Text to match against the filter values. |

Output fields:

- `values`: Values
- `has_more_values`: Has More Values (boolean)

### `metabase_search_dashboard_parameter_values`

**Search Dashboard Parameter Values.** Returns a dashboard filter's values that match a search text. Use it instead of List Dashboard Parameter Values when the filter has many values. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dashboardId` | number | yes |  | Dashboard ID. Numeric ID of the dashboard. Get it from List Dashboards or Search. |
| `parameterId` | string | yes |  | Parameter ID. The filter parameter's `id` (not its slug), from the `parameters` list returned by Get Card or Get Dashboard. |
| `query` | string | yes |  | Search Text. Text to match against the filter values. |

Output fields:

- `values`: Values
- `has_more_values`: Has More Values (boolean)

### `metabase_search_field_values`

**Search Field Values.** Returns values of a field that match a search text, e.g. to find a customer name for a filter. Optionally search a different field (such as a name column) linked to it. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldId` | number | yes |  | Field ID. Numeric ID of the field (column). Get it from Get Table Metadata or List Database Fields. |
| `value` | string | yes |  | Search Text. Text to match. |
| `searchFieldId` | number | no |  | Search Field ID. Field whose values are matched, e.g. a name column linked to an ID field. Empty = the same field. |

### `metabase_search`

**Search.** Full-text search across Metabase items, returning ids, types and locations, one page at a time. Use it to find a card, dashboard, collection or table id by name. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `q` | string | no |  | Search Text. Text to search for. Empty = all items (filter by type instead). |
| `models` | string | no |  | Item Type. Only return this type of item. Empty = all types. One of `"card"`, `"dataset"`, `"metric"`, `"dashboard"`, `"collection"`, `"table"`, `"database"`, `"segment"`, `"action"`, `"document"`. |
| `collectionId` | number | no |  | Collection ID. Only search inside this collection, from List Collections. Empty = everywhere. |
| `archived` | string | no |  | Archived. Yes = only trashed items. Empty = active items. One of `true`, `false`. |
| `limit` | number | no | `50` | Limit. Maximum number of items to return. Defaults to 50. |
| `offset` | number | no |  | Offset. Number of items to skip, for the next page. Defaults to 0. |

Output fields:

- `data`: Data
- `data[].description`: Description
- `data[].archived`: Archived (boolean)
- `data[].bookmark`: Bookmark (boolean)
- `data[].last_editor_common_name`: Last Editor Common Name
- `data[].pk_ref`: PK Ref
- `data[].official_collection`: Official Collection
- `data[].name`: Name
- `data[].curated`: Curated (boolean)
- `data[].creator_common_name`: Creator Common Name
- `data[].collection_authority_level`: Collection Authority Level
- `data[].creator_id`: Creator ID (number)
- `data[].updated_at`: Updated At (datetime)
- `data[].moderated_status`: Moderated Status
- `data[].last_editor_id`: Last Editor ID (number)
- `data[].id`: ID (number)
- `data[].last_edited_at`: Last Edited At (datetime)
- `data[].context`: Context
- `data[].scores`: Scores
- `data[].scores[].score`: Score (number)
- `data[].scores[].name`: Name
- `data[].scores[].weight`: Weight (number)
- `data[].scores[].contribution`: Contribution (number)
- `data[].collection`: Collection
- `data[].collection.id`: ID
- `data[].collection.name`: Name
- `data[].collection.type`: Type
- `data[].verified`: Verified
- `data[].created_at`: Created At (datetime)
- `data[].model`: Model
- `data[].display_type`: Display Type
- `data[].database_id`: Database ID (number)
- `data[].query_type`: Query Type
- `data[].dashboardcard_count`: Dashboardcard Count (number)
- `data[].display`: Display
- `data[].document_name`: Document Name
- `data[].type`: Type
- `data[].location`: Location
- `limit`: Limit (number)
- `models`: Models
- `offset`: Offset (number)
- `table_db_id`: Table DB ID
- `engine`: Engine
- `total`: Total (number)

### `metabase_send_alert`

**Send Alert.** Sends an existing alert to its recipients immediately, regardless of its schedule and condition. Each call sends again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `alertId` | number | yes |  | Alert ID. Numeric ID of the alert (notification). Get it from List Alerts. |

Output fields:

- `sent`: Sent (boolean)
- `alertId`: Alert ID (number)

### `metabase_sync_database_schema`

**Sync Database Schema.** Starts a background sync so Metabase picks up new or changed tables and columns; returns immediately, before the sync finishes. Needs an admin key. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `databaseId` | number | yes |  | Database ID. Numeric ID of the connected database. Get it from List Databases. |

Output fields:

- `status`: Status

### `metabase_sync_table_schema`

**Sync Table Schema.** Starts a background sync of one table so Metabase picks up new or changed columns; returns before it finishes. Needs an admin key. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tableId` | number | yes |  | Table ID. Numeric ID of the table. Get it from List Tables, List Schema Tables or Search. |

Output fields:

- `status`: Status

### `metabase_update_action`

**Update Action.** Changes only the fields you set on a Metabase action. Archived = Yes hides it (recoverable). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `actionId` | number | yes |  | Action ID. Numeric ID of the Metabase action. Get it from List Actions. |
| `name` | string | no |  | Name. New name. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |
| `datasetQuery` | JSON | no |  | Dataset Query. New SQL query definition (SQL actions only). Empty = unchanged. |
| `parameters` | JSON | no |  | Parameters. Replaces the parameter list. Empty = unchanged. |
| `archived` | string | no |  | Archived. Yes archives the action, No restores it. Empty = unchanged. One of `true`, `false`. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `database_id`: Database ID (number)
- `name`: Name
- `type`: Type
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `dataset_query`: Dataset Query
- `model_id`: Model ID (number)
- `id`: ID (number)
- `parameter_mappings`: Parameter Mappings
- `entity_id`: Entity ID
- `parameters`: Parameters
- `parameters[].id`: ID
- `parameters[].name`: Name
- `parameters[].slug`: Slug
- `parameters[].type`: Type
- `parameters[].target`: Target
- `created_at`: Created At (datetime)
- `public_uuid`: Public UUID

### `metabase_update_alert`

**Update Alert.** Changes only the settings you set on an alert (active state, condition, send-once, schedule); everything else, including recipients, is kept. Archive with Active = No. Concurrent edits to the same alert can overwrite each other. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `alertId` | number | yes |  | Alert ID. Numeric ID of the alert (notification). Get it from List Alerts. |
| `active` | string | no |  | Active. No archives the alert, Yes restores it. Empty = unchanged. One of `true`, `false`. |
| `sendCondition` | string | no |  | Send When. When the alert fires. Empty = unchanged. One of `"has_result"`, `"goal_above"`, `"goal_below"`. |
| `sendOnce` | string | no |  | Send Once. Stop after the first send. Empty = unchanged. One of `true`, `false`. |
| `cronSchedule` | string | no |  | Cron Schedule. New Quartz cron expression, e.g. "0 0 9 * * ?". Empty = unchanged. |

Output fields:

- `payload_id`: Payload ID (number)
- `payload`: Payload
- `payload.id`: ID (number)
- `payload.card_id`: Card ID (number)
- `payload.send_once`: Send Once (boolean)
- `payload.send_condition`: Send Condition
- `payload.created_at`: Created At (datetime)
- `payload.updated_at`: Updated At (datetime)
- `payload.disable_links`: Disable Links (boolean)
- `payload.card`: Card
- `payload.card.description`: Description
- `payload.card.archived`: Archived (boolean)
- `payload.card.table_id`: Table ID (number)
- `payload.card.database_id`: Database ID (number)
- `payload.card.enable_embedding`: Enable Embedding (boolean)
- `payload.card.collection_id`: Collection ID (number)
- `payload.card.query_type`: Query Type
- `payload.card.name`: Name
- `payload.card.document_id`: Document ID
- `payload.card.last_used_at`: Last Used At (datetime)
- `payload.card.type`: Type
- `payload.card.creator_id`: Creator ID (number)
- `payload.card.updated_at`: Updated At (datetime)
- `payload.card.embedding_params`: Embedding Params (an object whose keys vary)
- `payload.card.cache_ttl`: Cache TTL
- `payload.card.dataset_query`: Dataset Query
- `payload.card.id`: ID (number)
- `payload.card.parameter_mappings`: Parameter Mappings
- `payload.card.display`: Display
- `payload.card.entity_id`: Entity ID
- `payload.card.parameters`: Parameters
- `payload.card.dashboard_id`: Dashboard ID
- `payload.card.created_at`: Created At (datetime)
- `payload.card.public_uuid`: Public UUID
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `payload_type`: Payload Type
- `handlers`: Handlers
- `handlers[].template_id`: Template ID
- `handlers[].channel_type`: Channel Type
- `handlers[].channel`: Channel
- `handlers[].template`: Template
- `handlers[].recipients`: Recipients
- `handlers[].recipients[].id`: ID (number)
- `handlers[].recipients[].notification_handler_id`: Notification Handler ID (number)
- `handlers[].recipients[].type`: Type
- `handlers[].recipients[].user_id`: User ID (number)
- `handlers[].recipients[].permissions_group_id`: Permissions Group ID
- `handlers[].recipients[].created_at`: Created At (datetime)
- `handlers[].recipients[].updated_at`: Updated At (datetime)
- `handlers[].recipients[].user`: User
- `handlers[].channel_id`: Channel ID
- `handlers[].updated_at`: Updated At (datetime)
- `handlers[].notification_id`: Notification ID (number)
- `handlers[].active`: Active (boolean)
- `handlers[].id`: ID (number)
- `handlers[].created_at`: Created At (datetime)
- `creator_id`: Creator ID (number)
- `subscriptions`: Subscriptions
- `subscriptions[].id`: ID (number)
- `subscriptions[].notification_id`: Notification ID (number)
- `subscriptions[].type`: Type
- `subscriptions[].event_name`: Event Name
- `subscriptions[].created_at`: Created At (datetime)
- `subscriptions[].cron_schedule`: Cron Schedule
- `subscriptions[].ui_display_type`: Ui Display Type
- `updated_at`: Updated At (datetime)
- `active`: Active (boolean)
- `id`: ID (number)
- `created_at`: Created At (datetime)

### `metabase_update_card`

**Update Card.** Changes only the fields you set on a question (card): name, query, display, collection, archive state or static embedding. Archive (recoverable) is preferred over Delete Card. Embedding fields need an admin key and embedding enabled on the instance. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cardId` | number | yes |  | Card ID. Numeric ID of the question (card or model). Get it from List Cards or Search. |
| `name` | string | no |  | Name. New name. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |
| `datasetQuery` | JSON | no |  | Dataset Query. New query definition (same shape as in Create Card). Empty = unchanged. |
| `display` | string | no |  | Display. New visualization type, e.g. table, bar, line. Empty = unchanged. |
| `parameters` | JSON | no |  | Parameters. Replaces the filter widgets (same shape as in Create Card). Empty = unchanged. |
| `visualizationSettings` | JSON | no |  | Visualization Settings. Replaces the visualization settings. Empty = unchanged. |
| `collectionId` | number | no |  | Collection ID. Move to this collection. Empty = unchanged. |
| `archived` | string | no |  | Archived. Yes moves the card to the trash, No restores it. Empty = unchanged. One of `true`, `false`. |
| `enableEmbedding` | string | no |  | Enable Embedding. Turn static embedding on or off. Empty = unchanged. One of `true`, `false`. |
| `embeddingParams` | JSON | no |  | Embedding Params. How each filter is exposed in the embed, keyed by parameter slug: {"category": "enabled"}. Values: disabled, enabled (editable), locked. Empty = unchanged. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `table_id`: Table ID (number)
- `creator`: Creator
- `creator.id`: ID (number)
- `creator.first_name`: First Name
- `creator.last_name`: Last Name
- `creator.email`: Email (email)
- `creator.common_name`: Common Name
- `database_id`: Database ID (number)
- `enable_embedding`: Enable Embedding (boolean)
- `collection_id`: Collection ID (number)
- `query_type`: Query Type
- `name`: Name
- `document_id`: Document ID
- `last_used_at`: Last Used At (datetime)
- `dashboard`: Dashboard
- `dashboard.name`: Name
- `dashboard.id`: ID (number)
- `dashboard.moderation_status`: Moderation Status
- `type`: Type
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `embedding_params`: Embedding Params (an object whose keys vary)
- `cache_ttl`: Cache TTL
- `dataset_query`: Dataset Query
- `id`: ID (number)
- `parameter_mappings`: Parameter Mappings
- `display`: Display
- `entity_id`: Entity ID
- `collection`: Collection
- `collection.description`: Description
- `collection.archived`: Archived (boolean)
- `collection.slug`: Slug
- `collection.name`: Name
- `collection.personal_owner_id`: Personal Owner ID
- `collection.type`: Type
- `collection.id`: ID (number)
- `collection.entity_id`: Entity ID
- `collection.location`: Location
- `collection.created_at`: Created At (datetime)
- `parameters`: Parameters
- `parameters[].id`: ID
- `parameters[].name`: Name
- `parameters[].slug`: Slug
- `parameters[].type`: Type
- `parameters[].target`: Target
- `parameters[].values_source_type`: Values Source Type
- `parameters[].values_source_config`: Values Source Config
- `dashboard_id`: Dashboard ID (number)
- `created_at`: Created At (datetime)
- `public_uuid`: Public UUID

### `metabase_update_collection`

**Update Collection.** Changes only the fields you set on a collection: name, description, parent (to move it) or archive state. Archiving moves it and its contents to the trash (recoverable). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | number | yes |  | Collection ID. Numeric ID of the collection, from List Collections. |
| `name` | string | no |  | Name. New name. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |
| `parentId` | number | no |  | Parent Collection ID. Move it inside this collection, from List Collections. Empty = unchanged. |
| `archived` | string | no |  | Archived. Yes moves the collection to the trash, No restores it. Empty = unchanged. One of `true`, `false`. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `slug`: Slug
- `name`: Name
- `personal_owner_id`: Personal Owner ID
- `type`: Type
- `parent_id`: Parent ID (number)
- `id`: ID (number)
- `entity_id`: Entity ID
- `location`: Location
- `created_at`: Created At (datetime)

### `metabase_update_dashboard_subscription`

**Update Dashboard Subscription.** Changes only the fields you set on a dashboard subscription. Channels replaces the whole delivery configuration (schedule and recipients), so start from Get Dashboard Subscription. Archive with Archived = Yes. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriptionId` | number | yes |  | Subscription ID. Numeric ID of the dashboard subscription. Get it from List Dashboard Subscriptions. |
| `name` | string | no |  | Name. New name. Empty = unchanged. |
| `archived` | string | no |  | Archived. Yes stops and archives the subscription, No restores it. Empty = unchanged. One of `true`, `false`. |
| `skipIfEmpty` | string | no |  | Skip If Empty. Do not send when every card is empty. Empty = unchanged. One of `true`, `false`. |
| `channels` | JSON | no |  | Channels. Replaces ALL channels (schedule + recipients), in the shape of `channels` from Get Dashboard Subscription. Empty = unchanged. |

Output fields:

- `archived`: Archived (boolean)
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `channels`: Channels
- `channels[].schedule_type`: Schedule Type
- `channels[].schedule_hour`: Schedule Hour (number)
- `channels[].channel_type`: Channel Type
- `channels[].schedule_frame`: Schedule Frame
- `channels[].recipients`: Recipients
- `channels[].recipients[].email`: Email (email)
- `channels[].channel_id`: Channel ID
- `channels[].updated_at`: Updated At (datetime)
- `channels[].pulse_id`: Pulse ID (number)
- `channels[].id`: ID (number)
- `channels[].schedule_day`: Schedule Day
- `channels[].entity_id`: Entity ID
- `channels[].enabled`: Enabled (boolean)
- `channels[].created_at`: Created At (datetime)
- `collection_id`: Collection ID (number)
- `name`: Name
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `id`: ID (number)
- `cards`: Cards
- `cards[].description`: Description
- `cards[].format_rows`: Format Rows (boolean)
- `cards[].include_xls`: Include XLS (boolean)
- `cards[].dashboard_card_id`: Dashboard Card ID (number)
- `cards[].collection_id`: Collection ID (number)
- `cards[].name`: Name
- `cards[].pivot_results`: Pivot Results (boolean)
- `cards[].id`: ID (number)
- `cards[].parameter_mappings`: Parameter Mappings
- `cards[].include_csv`: Include CSV (boolean)
- `cards[].display`: Display
- `cards[].dashboard_id`: Dashboard ID (number)
- `entity_id`: Entity ID
- `skip_if_empty`: Skip If Empty (boolean)
- `parameters`: Parameters
- `disable_links`: Disable Links (boolean)
- `dashboard_id`: Dashboard ID (number)
- `created_at`: Created At (datetime)

### `metabase_update_dashboard`

**Update Dashboard.** Changes only the fields you set on a dashboard. Dashcards and Tabs each replace the whole list: cards or tabs you leave out are removed, so start from Get Dashboard; new dashcards need a negative id. Archive (recoverable) is preferred over Delete Dashboard; embedding fields need an admin key and embedding enabled. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dashboardId` | number | yes |  | Dashboard ID. Numeric ID of the dashboard. Get it from List Dashboards or Search. |
| `name` | string | no |  | Name. New name. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |
| `collectionId` | number | no |  | Collection ID. Move to this collection. Empty = unchanged. |
| `archived` | string | no |  | Archived. Yes moves the dashboard to the trash, No restores it. Empty = unchanged. One of `true`, `false`. |
| `dashcards` | JSON | no |  | Dashcards. Replaces ALL cards on the dashboard: [{"id": -1, "card_id": 12, "row": 0, "col": 0, "size_x": 12, "size_y": 6}]. Keep existing ones (with their ids) from Get Dashboard; new ones use negative ids. Empty = unchanged. |
| `tabs` | JSON | no |  | Tabs. Replaces ALL tabs: [{"id": -1, "name": "Overview"}]. Keep existing ones from Get Dashboard. Empty = unchanged. |
| `parameters` | JSON | no |  | Parameters. Replaces the dashboard filters (array). Empty = unchanged. |
| `enableEmbedding` | string | no |  | Enable Embedding. Turn static embedding on or off. Empty = unchanged. One of `true`, `false`. |
| `embeddingParams` | JSON | no |  | Embedding Params. How each filter is exposed in the embed, keyed by parameter slug: {"category": "enabled"}. Values: disabled, enabled, locked. Empty = unchanged. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `dashcards`: Dashcards
- `dashcards[].size_x`: Size X (number)
- `dashcards[].collection_authority_level`: Collection Authority Level
- `dashcards[].card`: Card
- `dashcards[].card.description`: Description
- `dashcards[].card.archived`: Archived (boolean)
- `dashcards[].card.table_id`: Table ID (number)
- `dashcards[].card.database_id`: Database ID (number)
- `dashcards[].card.enable_embedding`: Enable Embedding (boolean)
- `dashcards[].card.collection_id`: Collection ID (number)
- `dashcards[].card.query_type`: Query Type
- `dashcards[].card.download_perms`: Download Perms
- `dashcards[].card.name`: Name
- `dashcards[].card.document_id`: Document ID
- `dashcards[].card.last_used_at`: Last Used At (datetime)
- `dashcards[].card.type`: Type
- `dashcards[].card.creator_id`: Creator ID (number)
- `dashcards[].card.updated_at`: Updated At (datetime)
- `dashcards[].card.embedding_params`: Embedding Params
- `dashcards[].card.cache_ttl`: Cache TTL
- `dashcards[].card.dataset_query`: Dataset Query
- `dashcards[].card.id`: ID (number)
- `dashcards[].card.parameter_mappings`: Parameter Mappings
- `dashcards[].card.display`: Display
- `dashcards[].card.entity_id`: Entity ID
- `dashcards[].card.parameters`: Parameters
- `dashcards[].card.dashboard_id`: Dashboard ID (number)
- `dashcards[].card.created_at`: Created At (datetime)
- `dashcards[].card.public_uuid`: Public UUID
- `dashcards[].updated_at`: Updated At (datetime)
- `dashcards[].col`: Col (number)
- `dashcards[].id`: ID (number)
- `dashcards[].parameter_mappings`: Parameter Mappings
- `dashcards[].parameter_mappings[].target`: Target
- `dashcards[].parameter_mappings[].card_id`: Card ID (number)
- `dashcards[].parameter_mappings[].parameter_id`: Parameter ID
- `dashcards[].card_id`: Card ID (number)
- `dashcards[].entity_id`: Entity ID
- `dashcards[].size_y`: Size Y (number)
- `dashcards[].dashboard_id`: Dashboard ID (number)
- `dashcards[].created_at`: Created At (datetime)
- `dashcards[].row`: Row (number)
- `can_set_cache_policy`: Can Set Cache Policy (boolean)
- `tabs`: Tabs
- `tabs[].id`: ID (number)
- `tabs[].dashboard_id`: Dashboard ID (number)
- `tabs[].name`: Name
- `tabs[].position`: Position (number)
- `tabs[].entity_id`: Entity ID
- `tabs[].created_at`: Created At (datetime)
- `tabs[].updated_at`: Updated At (datetime)
- `enable_embedding`: Enable Embedding (boolean)
- `collection_id`: Collection ID (number)
- `name`: Name
- `caveats`: Caveats
- `collection_authority_level`: Collection Authority Level
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `embedding_params`: Embedding Params (an object whose keys vary)
- `cache_ttl`: Cache TTL
- `last_used_param_values`: Last Used Param Values (an object whose keys vary)
- `id`: ID (number)
- `last_viewed_at`: Last Viewed At (datetime)
- `position`: Position
- `entity_id`: Entity ID
- `collection`: Collection
- `collection.description`: Description
- `collection.archived`: Archived (boolean)
- `collection.slug`: Slug
- `collection.name`: Name
- `collection.personal_owner_id`: Personal Owner ID
- `collection.type`: Type
- `collection.id`: ID (number)
- `collection.entity_id`: Entity ID
- `collection.location`: Location
- `collection.created_at`: Created At (datetime)
- `parameters`: Parameters
- `parameters[].id`: ID
- `parameters[].name`: Name
- `parameters[].slug`: Slug
- `parameters[].type`: Type
- `parameters[].values_source_type`: Values Source Type
- `parameters[].values_source_config`: Values Source Config
- `created_at`: Created At (datetime)
- `public_uuid`: Public UUID
- `points_of_interest`: Points Of Interest

### `metabase_update_database`

**Update Database.** Changes only the fields you set on a connected database: display name, description, caveats, auto-run and cache settings. Connection credentials are not changed. Needs an admin key. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `databaseId` | number | yes |  | Database ID. Numeric ID of the connected database. Get it from List Databases. |
| `name` | string | no |  | Name. New display name. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |
| `caveats` | string | no |  | Caveats. Things users should know about this data. Empty = unchanged. |
| `pointsOfInterest` | string | no |  | Points of Interest. What is useful about this data. Empty = unchanged. |
| `autoRunQueries` | string | no |  | Auto-run Queries. Run query-builder questions automatically. Empty = unchanged. One of `true`, `false`. |
| `cacheTtl` | number | no |  | Cache TTL (hours). How long to cache query results. Empty = unchanged. |

Output fields:

- `description`: Description
- `features`: Features
- `timezone`: Timezone
- `auto_run_queries`: Auto Run Queries (boolean)
- `is_stub`: Is Stub (boolean)
- `name`: Name
- `caveats`: Caveats
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `provider_name`: Provider Name
- `cache_ttl`: Cache TTL
- `id`: ID (number)
- `schedules`: Schedules
- `schedules.metadata_sync`: Metadata Sync
- `schedules.metadata_sync.schedule_minute`: Schedule Minute (number)
- `schedules.metadata_sync.schedule_day`: Schedule Day
- `schedules.metadata_sync.schedule_frame`: Schedule Frame
- `schedules.metadata_sync.schedule_hour`: Schedule Hour
- `schedules.metadata_sync.schedule_type`: Schedule Type
- `schedules.cache_field_values`: Cache Field Values
- `schedules.cache_field_values.schedule_minute`: Schedule Minute (number)
- `schedules.cache_field_values.schedule_day`: Schedule Day
- `schedules.cache_field_values.schedule_frame`: Schedule Frame
- `schedules.cache_field_values.schedule_hour`: Schedule Hour (number)
- `schedules.cache_field_values.schedule_type`: Schedule Type
- `engine`: Engine
- `refingerprint`: Refingerprint
- `created_at`: Created At (datetime)
- `points_of_interest`: Points Of Interest
- `admin_details`: Admin Details

### `metabase_update_document`

**Update Document.** Changes only the fields you set on a document. Text or Content replaces the whole body. Archived = Yes moves it to the trash (recoverable). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `documentId` | number | yes |  | Document ID. Numeric ID of the document. Get it from List Documents or Search. |
| `name` | string | no |  | Name. New name. Empty = unchanged. |
| `text` | string | no |  | Text. Plain-text content; blank lines separate paragraphs. Replaces the body. Set this or Content, not both. |
| `content` | JSON | no |  | Content. Rich content as a ProseMirror document, e.g. {"type": "doc", "content": [{"type": "paragraph", "content": [{"type": "text", "text": "Hello"}]}]}. Replaces the body. Set this or Text, not both. |
| `collectionId` | number | no |  | Collection ID. Move to this collection. Empty = unchanged. |
| `archived` | string | no |  | Archived. Yes moves the document to the trash, No restores it. Empty = unchanged. One of `true`, `false`. |

Output fields:

- `archived`: Archived (boolean)
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `collection_id`: Collection ID (number)
- `name`: Name
- `creator_id`: Creator ID (number)
- `content_type`: Content Type
- `updated_at`: Updated At (datetime)
- `document`: Document
- `document.type`: Type
- `document.content`: Content
- `id`: ID (number)
- `is_placeholder`: Is Placeholder (boolean)
- `last_viewed_at`: Last Viewed At (datetime)
- `entity_id`: Entity ID
- `exploration_id`: Exploration ID
- `created_at`: Created At (datetime)
- `public_uuid`: Public UUID

### `metabase_update_field_values`

**Update Field Values.** Replaces the custom display mapping of a field's values, e.g. 1 → "Active". Needs an admin key and the field's display set to custom mapping. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldId` | number | yes |  | Field ID. Numeric ID of the field (column). Get it from Get Table Metadata or List Database Fields. |
| `values` | JSON | yes |  | Values. Array of [value, "display name"] pairs, e.g. [[1, "Active"], [0, "Inactive"]]. |

Output fields:

- `status`: Status

### `metabase_update_field`

**Update Field.** Changes only the fields you set on a column's data-model settings: display name, description, semantic type, visibility, foreign-key target, filter-values behaviour. Needs an admin key. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldId` | number | yes |  | Field ID. Numeric ID of the field (column). Get it from Get Table Metadata or List Database Fields. |
| `displayName` | string | no |  | Display Name. New display name. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |
| `semanticType` | string | no |  | Semantic Type. e.g. type/Category, type/Email, type/FK, type/PK, type/Currency. Empty = unchanged. |
| `visibilityType` | string | no |  | Visibility. Where the field shows. Empty = unchanged. One of `"normal"`, `"details-only"`, `"sensitive"`, `"hidden"`, `"retired"`. |
| `fkTargetFieldId` | number | no |  | Foreign Key Target Field ID. With semantic type type/FK: the field this column points to. Empty = unchanged. |
| `hasFieldValues` | string | no |  | Filter Values. How filters on this field offer values. Empty = unchanged. One of `"list"`, `"search"`, `"none"`, `"auto-list"`. |
| `settings` | JSON | no |  | Settings. Formatting settings object, e.g. {"currency": "EUR"}. Replaces the existing settings. Empty = unchanged. |

Output fields:

- `description`: Description
- `database_type`: Database Type
- `semantic_type`: Semantic Type
- `table_id`: Table ID (number)
- `coercion_strategy`: Coercion Strategy
- `database_indexed`: Database Indexed
- `dimension_interestingness`: Dimension Interestingness (number)
- `name`: Name
- `fingerprint_version`: Fingerprint Version (number)
- `has_field_values`: Has Field Values
- `database_is_pk`: Database Is PK
- `caveats`: Caveats
- `fk_target_field_id`: FK Target Field ID
- `updated_at`: Updated At (datetime)
- `custom_position`: Custom Position (number)
- `database_default`: Database Default
- `effective_type`: Effective Type
- `active`: Active (boolean)
- `parent_id`: Parent ID
- `id`: ID (number)
- `last_analyzed`: Last Analyzed (datetime)
- `database_partitioned`: Database Partitioned
- `database_is_auto_increment`: Database Is Auto Increment (boolean)
- `json_unfolding`: JSON Unfolding (boolean)
- `position`: Position (number)
- `visibility_type`: Visibility Type
- `target`: Target
- `preview_display`: Preview Display (boolean)
- `database_is_generated`: Database Is Generated (boolean)
- `data_sensitivity`: Data Sensitivity
- `display_name`: Display Name
- `database_position`: Database Position (number)
- `database_required`: Database Required (boolean)
- `database_is_nullable`: Database Is Nullable (boolean)
- `created_at`: Created At (datetime)
- `base_type`: Base Type
- `points_of_interest`: Points Of Interest

### `metabase_update_glossary_entry`

**Update Glossary Entry.** Sets a glossary entry's term and definition; both are required because Metabase replaces the entry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `glossaryId` | number | yes |  | Glossary Entry ID. Numeric ID of the glossary entry. Get it from List Glossary Entries. |
| `term` | string | yes |  | Term. |
| `definition` | string | yes |  | Definition. |

Output fields:

- `id`: ID (number)
- `term`: Term
- `definition`: Definition
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `creator_id`: Creator ID (number)
- `entity_id`: Entity ID
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name

### `metabase_update_segment`

**Update Segment.** Changes only the fields you set on a segment, with a revision message kept in its history. Archived = Yes hides it (recoverable). Needs an admin key. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `segmentId` | number | yes |  | Segment ID. Numeric ID of the segment. Get it from List Segments. |
| `revisionMessage` | string | yes |  | Revision Message. Why the change was made, kept in the history. Required by Metabase. |
| `name` | string | no |  | Name. New name. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |
| `definition` | JSON | no |  | Definition. New filter definition (MBQL, same shape as Create Segment). Empty = unchanged. |
| `archived` | string | no |  | Archived. Yes archives the segment, No restores it. Empty = unchanged. One of `true`, `false`. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `table_id`: Table ID (number)
- `definition`: Definition
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `name`: Name
- `caveats`: Caveats
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `id`: ID (number)
- `entity_id`: Entity ID
- `created_at`: Created At (datetime)
- `points_of_interest`: Points Of Interest

### `metabase_update_snippet`

**Update Snippet.** Changes only the fields you set on a SQL snippet; renaming breaks questions that reference the old name. Archived = Yes hides it (recoverable). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `snippetId` | number | yes |  | Snippet ID. Numeric ID of the SQL snippet. Get it from List Snippets. |
| `name` | string | no |  | Name. New name. Empty = unchanged. |
| `content` | string | no |  | SQL. New SQL fragment. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |
| `archived` | string | no |  | Archived. Yes archives the snippet, No restores it. Empty = unchanged. One of `true`, `false`. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `content`: Content
- `collection_id`: Collection ID
- `name`: Name
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `id`: ID (number)
- `entity_id`: Entity ID
- `template_tags`: Template Tags
- `created_at`: Created At (datetime)

### `metabase_update_table`

**Update Table.** Changes only the fields you set on a table's data-model settings: display name, description, visibility, caveats, field order. Needs an admin key. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tableId` | number | yes |  | Table ID. Numeric ID of the table. Get it from List Tables, List Schema Tables or Search. |
| `displayName` | string | no |  | Display Name. New display name. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |
| `visibilityType` | string | no |  | Visibility. Hide the table from users. Empty = unchanged. One of `"hidden"`, `"technical"`, `"cruft"`. |
| `caveats` | string | no |  | Caveats. Things users should know about this table. Empty = unchanged. |
| `pointsOfInterest` | string | no |  | Points of Interest. What is useful about this table. Empty = unchanged. |
| `fieldOrder` | string | no |  | Field Order. How columns are ordered. Empty = unchanged. One of `"database"`, `"alphabetical"`, `"smart"`, `"custom"`. |

Output fields:

- `description`: Description
- `entity_type`: Entity Type
- `schema`: Schema
- `is_writable`: Is Writable (boolean)
- `database_require_filter`: Database Require Filter
- `collection_id`: Collection ID
- `name`: Name
- `transform_target`: Transform Target (boolean)
- `fields`: Fields
- `fields[].description`: Description
- `fields[].database_type`: Database Type
- `fields[].semantic_type`: Semantic Type
- `fields[].table_id`: Table ID (number)
- `fields[].coercion_strategy`: Coercion Strategy
- `fields[].database_indexed`: Database Indexed
- `fields[].dimension_interestingness`: Dimension Interestingness (number)
- `fields[].name`: Name
- `fields[].fingerprint_version`: Fingerprint Version (number)
- `fields[].has_field_values`: Has Field Values
- `fields[].database_is_pk`: Database Is PK (boolean)
- `fields[].caveats`: Caveats
- `fields[].fk_target_field_id`: FK Target Field ID
- `fields[].updated_at`: Updated At (datetime)
- `fields[].custom_position`: Custom Position (number)
- `fields[].database_default`: Database Default
- `fields[].effective_type`: Effective Type
- `fields[].active`: Active (boolean)
- `fields[].parent_id`: Parent ID
- `fields[].id`: ID (number)
- `fields[].last_analyzed`: Last Analyzed
- `fields[].database_partitioned`: Database Partitioned
- `fields[].database_is_auto_increment`: Database Is Auto Increment (boolean)
- `fields[].json_unfolding`: JSON Unfolding (boolean)
- `fields[].position`: Position (number)
- `fields[].visibility_type`: Visibility Type
- `fields[].target`: Target
- `fields[].preview_display`: Preview Display (boolean)
- `fields[].database_is_generated`: Database Is Generated (boolean)
- `fields[].data_sensitivity`: Data Sensitivity
- `fields[].display_name`: Display Name
- `fields[].database_position`: Database Position (number)
- `fields[].database_required`: Database Required (boolean)
- `fields[].database_is_nullable`: Database Is Nullable (boolean)
- `fields[].created_at`: Created At (datetime)
- `fields[].base_type`: Base Type
- `fields[].points_of_interest`: Points Of Interest
- `caveats`: Caveats
- `owner_email`: Owner Email
- `transform_id`: Transform ID
- `updated_at`: Updated At (datetime)
- `is_published`: Is Published (boolean)
- `owner_user_id`: Owner User ID
- `active`: Active (boolean)
- `id`: ID (number)
- `db_id`: DB ID (number)
- `archived_at`: Archived At
- `data_source`: Data Source
- `visibility_type`: Visibility Type
- `deactivated_at`: Deactivated At
- `data_authority`: Data Authority
- `is_upload`: Is Upload (boolean)
- `display_name`: Display Name
- `data_layer`: Data Layer
- `created_at`: Created At (datetime)
- `estimated_row_count`: Estimated Row Count
- `points_of_interest`: Points Of Interest

### `metabase_update_timeline_event`

**Update Timeline Event.** Changes only the fields you set on a timeline event, including moving it to another timeline. Archived = Yes hides it (recoverable). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | number | yes |  | Event ID. Numeric ID of the timeline event. Get it from Get Timeline (with events). |
| `name` | string | no |  | Name. New name. Empty = unchanged. |
| `timestamp` | ISO date-time string | no |  | Timestamp. New time, ISO 8601. Empty = unchanged. |
| `timezone` | string | no |  | Time Zone. New IANA time zone. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |
| `timelineId` | number | no |  | Timeline ID. Move the event to this timeline. Empty = unchanged. |
| `archived` | string | no |  | Archived. Yes archives the event, No restores it. Empty = unchanged. One of `true`, `false`. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `timezone`: Timezone
- `time_matters`: Time Matters (boolean)
- `name`: Name
- `timeline_id`: Timeline ID (number)
- `icon`: Icon
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `id`: ID (number)
- `timestamp`: Timestamp (datetime)
- `created_at`: Created At (datetime)

### `metabase_update_timeline`

**Update Timeline.** Changes only the fields you set on a timeline. Archived = Yes hides it and its events (recoverable). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timelineId` | number | yes |  | Timeline ID. Numeric ID of the timeline. Get it from List Timelines. |
| `name` | string | no |  | Name. New name. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |
| `collectionId` | number | no |  | Collection ID. Move to this collection. Empty = unchanged. |
| `archived` | string | no |  | Archived. Yes archives the timeline, No restores it. Empty = unchanged. One of `true`, `false`. |
| `icon` | string | no |  | Icon. Icon shown on charts. Empty = unchanged. One of `"star"`, `"cake"`, `"mail"`, `"warning"`, `"bell"`, `"cloud"`. |

Output fields:

- `description`: Description
- `archived`: Archived (boolean)
- `creator`: Creator
- `creator.email`: Email (email)
- `creator.first_name`: First Name
- `creator.is_data_analyst`: Is Data Analyst (boolean)
- `creator.last_login`: Last Login
- `creator.is_superuser`: Is Superuser (boolean)
- `creator.id`: ID (number)
- `creator.last_name`: Last Name
- `creator.date_joined`: Date Joined (datetime)
- `creator.common_name`: Common Name
- `default`: Default (boolean)
- `collection_id`: Collection ID (number)
- `name`: Name
- `icon`: Icon
- `creator_id`: Creator ID (number)
- `updated_at`: Updated At (datetime)
- `id`: ID (number)
- `entity_id`: Entity ID
- `collection`: Collection
- `collection.description`: Description
- `collection.archived`: Archived (boolean)
- `collection.slug`: Slug
- `collection.name`: Name
- `collection.personal_owner_id`: Personal Owner ID
- `collection.type`: Type
- `collection.id`: ID (number)
- `collection.entity_id`: Entity ID
- `collection.location`: Location
- `collection.created_at`: Created At (datetime)
- `created_at`: Created At (datetime)

### `metabase_update_user`

**Update User.** Changes only the fields you set on a user. Updating other users or admin status needs an admin key. Use Add Group Member / Remove Group Member for groups. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | number | yes |  | User ID. Numeric ID of the Metabase user. Get it from List Users or Get Current User. |
| `firstName` | string | no |  | First Name. New first name. Empty = unchanged. |
| `lastName` | string | no |  | Last Name. New last name. Empty = unchanged. |
| `email` | string | no |  | Email. New email. Empty = unchanged. |
| `locale` | string | no |  | Locale. Language code such as en or de. Empty = unchanged. |
| `isSuperuser` | string | no |  | Admin. Yes makes the user an admin, No removes admin. Empty = unchanged. One of `true`, `false`. |

Output fields:

- `email`: Email (email)
- `first_name`: First Name
- `is_data_analyst`: Is Data Analyst (boolean)
- `locale`: Locale
- `last_login`: Last Login
- `is_active`: Is Active (boolean)
- `user_group_memberships`: User Group Memberships
- `user_group_memberships[].id`: ID (number)
- `updated_at`: Updated At (datetime)
- `is_superuser`: Is Superuser (boolean)
- `id`: ID (number)
- `last_name`: Last Name
- `date_joined`: Date Joined (datetime)
- `common_name`: Common Name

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
