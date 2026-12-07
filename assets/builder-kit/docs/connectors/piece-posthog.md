# PostHog

Open-source product analytics

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-posthog'
```

Categories: BUSINESS_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> Connect your PostHog account.
>
> **Personal API Key**: Go to PostHog → Settings → Personal API Keys → Create personal API key.
>
> **Project ID**: Found in the URL when viewing your project: `/project/{id}/`
>
> **API Host**: The base URL for private API calls.
> - US Cloud (default): `https://us.posthog.com`
> - EU Cloud: `https://eu.posthog.com`
> - Self-hosted: your instance URL (e.g. `https://posthog.mycompany.com`)
>
> **Ingestion Host**: The base URL for event capture.
> - US Cloud (default): `https://us.i.posthog.com`
> - EU Cloud: `https://eu.i.posthog.com`
> - Self-hosted: same as your API Host

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `personal_api_key` | string | yes |  | Personal API Key. Your PostHog personal API key. |
| `project_id` | string | yes |  | Project ID. Your PostHog project ID (found in project settings URL) |
| `api_host` | string | no | `"https://us.posthog.com"` | API Host. Base URL for private API calls (default: https://us.posthog.com) |
| `ingestion_host` | string | no | `"https://us.i.posthog.com"` | Ingestion Host. Base URL for event capture (default: https://us.i.posthog.com) |

## Actions

### `create_event`

**Capture Event.** Sends a custom analytics event to PostHog for a user identified by distinct_id (the same ID your app uses, e.g. user ID or email), with optional event properties (keys starting with $set update the person). Returns the event uuid and timestamp. Ingestion is asynchronous: the event shows up in queries after a few seconds. Each call records a new event unless you pass the same uuid and timestamp again, which PostHog deduplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `event` | string | yes |  | Event Name. The name of the event to capture. |
| `distinct_id` | string | yes |  | Distinct ID. Unique identifier for the user performing the action (e.g. user ID or email address) |
| `properties` | object | no |  | Properties. Additional event properties as key/value pairs. |
| `timestamp` | ISO date-time string | no |  | Timestamp. When the event happened (ISO 8601). Defaults to now. |
| `uuid` | string | no |  | Event UUID. Reuse with the same timestamp to avoid duplicate events. |

Output fields:

- `uuid`: Event UUID
- `event`: Event
- `distinctId`: Distinct ID
- `timestamp`: Timestamp (datetime)
- `status`: Ingestion Status

### `create_project`

**Create Project.** Create a new PostHog project in your organization. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organization_id` | string | yes |  | Organization. The organization to create the project in. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | yes |  | Project Name. The name of the new project. |
| `anonymize_ips` | boolean | no |  | Anonymize IPs. Whether to anonymize incoming IP addresses. |

Output fields:

- `id`: Project ID (number)
- `uuid`: UUID
- `name`: Name
- `api_token`: Project API Key
- `organization`: Organization ID
- `timezone`: Timezone
- `anonymize_ips`: Anonymize IPs (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `get_feature_flags`

**Get Feature Flags.** Lists feature flags in the connected PostHog project (deleted flags excluded), up to limit (1-200, default 100). Returns each flag id, key, name (description), active, tags and creator. Use the numeric id with Get, Update or Delete Feature Flag. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `100` | Limit. Maximum number of feature flags to return, 1-200 (default: 100) |

Output fields:

- `id`: ID (number)
- `name`: Description
- `key`: Key
- `active`: Active (boolean)
- `deleted`: Deleted (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `tags`: Tags (comma separated)
- `created_by_email`: Created By Email (email)
- `created_by_name`: Created By Name

### `list_persons`

**List Persons.** Lists persons (identified users) in the connected PostHog project, newest first, up to limit (1-100, default 100). search filters by email, name or distinct ID (partial match). Returns id (numeric), uuid, distinct_ids (comma separated), name, email, created_at. To look up one known distinct ID exactly, use Get Person instead. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `100` | Limit. Maximum number of persons to return, 1-100 (default: 100) |
| `search` | string | no |  | Search. Filter persons by email or name. |

Output fields:

- `id`: ID
- `uuid`: UUID
- `distinct_ids`: Distinct IDs (comma separated)
- `name`: Name
- `email`: Email (email)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `run_hogql_query`

**Run HogQL Query.** Runs one HogQL SELECT query (PostHog SQL dialect over ClickHouse) on the connected project and returns rows as objects keyed by column name (a repeated column name gets a _2, _3 ... suffix; alias columns to control the keys). Tables: events (uuid, event, distinct_id, timestamp, properties.$current_url, person.properties.email ...), persons, sessions, groups, cohort_people. Always add a WHERE on timestamp and a LIMIT (PostHog caps results at 100 rows without LIMIT, max 10000); hasMore=true means the result was cut at the limit. Example: SELECT event, count() FROM events WHERE timestamp > now() - INTERVAL 7 DAY GROUP BY event ORDER BY count() DESC LIMIT 20. Read-only; INSERT/ALTER are rejected by PostHog. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | HogQL Query. A single SELECT statement. |

Output fields:

- `columns`: Columns
- `types`: Column Types
- `rows`: Rows
- `rowCount`: Row Count (number)
- `hasMore`: Has More (boolean)

### `get_person`

**Get Person.** Looks up the PostHog person who owns an exact distinct_id (the user ID or email your app sends with events) and returns id (person UUID), name, email, all distinctIds and all person properties. found=false (not an error) when no person has that distinct ID. To search by partial email or name, use List Persons. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `distinctId` | string | yes |  | Distinct ID. |

Output fields:

- `found`: Found (boolean)
- `id`: Person ID
- `name`: Name
- `email`: Email (email)
- `distinctIds`: Distinct IDs
- `properties`: Properties (an object whose keys vary)
- `createdAt`: Created At (datetime)

### `update_person_properties`

**Update Person Properties.** Updates properties of the PostHog person identified by distinct_id by sending a $set event (creates the person if the distinct ID is new). set overwrites values, setOnce only fills properties that are not set yet, unset is a list of property names to remove. At least one of the three is required. The change is applied asynchronously (seconds). Running it twice with the same values leaves the person unchanged, but records another $set event. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `distinctId` | string | yes |  | Distinct ID. |
| `set` | JSON | no |  | Set. Object of properties to set, e.g. {"plan": "pro"}. |
| `setOnce` | JSON | no |  | Set Once. Object of properties to set only if missing. |
| `unset` | array | no |  | Unset. Property names to remove. |

Output fields:

- `distinctId`: Distinct ID
- `uuid`: Event UUID
- `set`: Set Properties (an object whose keys vary)
- `setOnce`: Set-Once Properties (an object whose keys vary)
- `unset`: Removed Properties
- `status`: Ingestion Status

### `delete_person`

**Delete Person.** Permanently deletes a PostHog person by person UUID (the id from Get Person, not a distinct ID). deleteEvents=true also queues deletion of all their events (GDPR erasure; runs in the background, cannot be undone). New events with the same distinct ID will create a new person. Cannot be undone. Deleting an already-deleted person returns a not-found error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `personId` | string | yes |  | Person ID (UUID). |
| `deleteEvents` | boolean | no | `false` | Also Delete Events. |

Output fields:

- `id`: ID
- `deleted`: Deleted (boolean)

### `get_feature_flag`

**Get Feature Flag.** Returns one PostHog feature flag by numeric flag id (from Get Feature Flags): key, name (description), active, rolloutPercentage (null when the flag has several release conditions or variants), raw filters, tags and URL. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `flagId` | string | yes |  | Flag ID. |

Output fields:

- `id`: Flag ID (number)
- `key`: Key
- `name`: Description
- `active`: Active (boolean)
- `deleted`: Deleted (boolean)
- `rolloutPercentage`: Rollout % (number)
- `filters`: Filters (raw)
- `tags`: Tags
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `createdBy`: Created By (email) (email)
- `url`: URL (url)

### `create_feature_flag`

**Create Feature Flag.** Creates a boolean PostHog feature flag with one release condition that rolls out to rolloutPercentage (0-100, default 0) of all users. key must be unique in the project (letters, digits, - and _); a duplicate key fails with a validation error, so a retry after success does not create a second flag. active defaults to true. Returns the new flag id. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `key` | string | yes |  | Key. |
| `name` | string | no |  | Description. |
| `rolloutPercentage` | number | no | `0` | Rollout %. |
| `active` | boolean | no | `true` | Active. |

Output fields:

- `id`: Flag ID (number)
- `key`: Key
- `name`: Description
- `active`: Active (boolean)
- `deleted`: Deleted (boolean)
- `rolloutPercentage`: Rollout % (number)
- `filters`: Filters (raw)
- `tags`: Tags
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `createdBy`: Created By (email) (email)
- `url`: URL (url)

### `update_feature_flag`

**Update Feature Flag.** Updates a PostHog feature flag by numeric flag id. Only the fields you pass change: active (true/false) turns the flag on or off, name changes the description, rolloutPercentage (0-100) sets the rollout of a flag that has exactly one release condition (fails on flags with several conditions or variants, to avoid wiping them). At least one field is required. Safe to repeat with the same values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `flagId` | string | yes |  | Flag ID. |
| `active` | string | no |  | Active. One of `"true"`, `"false"`. |
| `name` | string | no |  | Description. |
| `rolloutPercentage` | number | no |  | Rollout %. |

Output fields:

- `id`: Flag ID (number)
- `key`: Key
- `name`: Description
- `active`: Active (boolean)
- `deleted`: Deleted (boolean)
- `rolloutPercentage`: Rollout % (number)
- `filters`: Filters (raw)
- `tags`: Tags
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `createdBy`: Created By (email) (email)
- `url`: URL (url)

### `delete_feature_flag`

**Delete Feature Flag.** Deletes a PostHog feature flag by numeric flag id (PostHog marks it deleted; it stops being served to users immediately and disappears from lists). Code that checks the flag key will get false. Repeating it on an already-deleted flag returns not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `flagId` | string | yes |  | Flag ID. |

Output fields:

- `id`: ID
- `deleted`: Deleted (boolean)

### `evaluate_feature_flags`

**Evaluate Feature Flags for User.** Evaluates every active feature flag for one distinct_id, the same way PostHog SDKs do, and returns each flag key with enabled, variant (for multivariate flags), reason and payload. Optional personProperties (object) override stored person properties for this check, e.g. {"email": "a@b.com"}. Read-only; does not record an event. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `distinctId` | string | yes |  | Distinct ID. |
| `personProperties` | JSON | no |  | Person Properties. |

Output fields:

- `distinctId`: Distinct ID
- `flags`: Flags
- `flags[].key`: Key
- `flags[].enabled`: Enabled (boolean)
- `flags[].variant`: Variant
- `flags[].reason`: Reason
- `flags[].payload`: Payload
- `errorsWhileComputingFlags`: Errors While Computing (boolean)

### `list_cohorts`

**List Cohorts.** Lists cohorts (saved groups of persons) in the PostHog project, optionally filtered by name with search. Returns id, name, description, count (persons, null until calculated), isStatic and isCalculating, plus hasMore/nextOffset for paging (limit 1-100). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. |
| `limit` | number | no | `50` | Limit. 1-100, default 50. |
| `offset` | number | no |  | Offset. Use nextOffset from the previous call. |

Output fields:

- `items`: Cohorts
- `items[].id`: Cohort ID (number)
- `items[].name`: Name
- `items[].description`: Description
- `items[].count`: Persons (number)
- `items[].isStatic`: Static (boolean)
- `items[].isCalculating`: Calculating (boolean)
- `items[].createdAt`: Created At (datetime)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)

### `list_insights`

**List Insights.** Lists saved insights (charts, funnels, trends) in the PostHog project, newest edits first, optionally filtered by name with search. Returns id, shortId, name, description, favorited, lastModifiedAt and a link, plus hasMore/nextOffset (limit 1-100). To compute numbers, use Run HogQL Query. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. |
| `limit` | number | no | `50` | Limit. 1-100, default 50. |
| `offset` | number | no |  | Offset. Use nextOffset from the previous call. |

Output fields:

- `items`: Insights
- `items[].id`: Insight ID (number)
- `items[].shortId`: Short ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].favorited`: Favorited (boolean)
- `items[].lastModifiedAt`: Last Modified (datetime)
- `items[].url`: URL (url)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)

### `list_dashboards`

**List Dashboards.** Lists dashboards in the PostHog project, optionally filtered by name with search. Returns id, name, description, pinned and a link, plus hasMore/nextOffset (limit 1-100). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. |
| `limit` | number | no | `50` | Limit. 1-100, default 50. |
| `offset` | number | no |  | Offset. Use nextOffset from the previous call. |

Output fields:

- `items`: Dashboards
- `items[].id`: Dashboard ID (number)
- `items[].name`: Name
- `items[].description`: Description
- `items[].pinned`: Pinned (boolean)
- `items[].createdAt`: Created At (datetime)
- `items[].url`: URL (url)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)

### `list_event_definitions`

**List Event Names.** Lists the event names (event definitions) PostHog has seen in the project, optionally filtered by search (partial name). Use it to find the exact event name before Run HogQL Query or Capture Event. Returns name, description, lastSeenAt and verified, plus hasMore/nextOffset (limit 1-100). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. |
| `limit` | number | no | `50` | Limit. 1-100, default 50. |
| `offset` | number | no |  | Offset. Use nextOffset from the previous call. |

Output fields:

- `items`: Event Definitions
- `items[].id`: Definition ID
- `items[].name`: Event Name
- `items[].description`: Description
- `items[].lastSeenAt`: Last Seen (datetime)
- `items[].verified`: Verified (boolean)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)

### `create_annotation`

**Create Annotation.** Adds an annotation to the PostHog project, shown as a marker on every chart at dateMarker (ISO 8601, default now), e.g. "Deployed v2.3" or "Marketing campaign started". scope project (default) shows it on all charts in the project, organization on all projects. Each call adds another annotation. Returns the annotation id. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `content` | string | yes |  | Content. |
| `dateMarker` | ISO date-time string | no |  | Date. |
| `scope` | string | no | `"project"` | Scope. One of `"project"`, `"organization"`. |

Output fields:

- `id`: Annotation ID (number)
- `content`: Content
- `dateMarker`: Date (datetime)
- `scope`: Scope
- `createdAt`: Created At (datetime)

### `delete_annotation`

**Delete Annotation.** Deletes a PostHog annotation by numeric annotation id (from Create Annotation). It disappears from all charts. Repeating it on an already-deleted annotation returns not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `annotationId` | string | yes |  | Annotation ID. |

Output fields:

- `id`: ID
- `deleted`: Deleted (boolean)

### `capture_events_batch`

**Capture Events (Batch).** Captures up to 1000 PostHog events in one request. events is an array of objects {event, distinctId, properties?, timestamp? (ISO 8601, default now), uuid?}. Each event without a uuid gets a new one; the returned uuids can be passed back on retry so PostHog deduplicates them instead of recording duplicates. Ingestion is asynchronous (events appear within seconds). The whole batch is validated before sending; one bad item fails the call with its position. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `events` | JSON | yes |  | Events. Array of {"event": "signed_up", "distinctId": "user-1", "properties": {...}, "timestamp": "...", "uuid": "..."}. |

Output fields:

- `count`: Events Sent (number)
- `events`: Events
- `events[].uuid`: Event UUID
- `events[].event`: Event
- `events[].distinctId`: Distinct ID
- `events[].timestamp`: Timestamp (datetime)
- `status`: Ingestion Status

### `delete_person_property`

**Delete Person Property.** Removes one property (by exact key, e.g. "plan") from a PostHog person, identified by person UUID (the id from Get Person, not a distinct ID). Applied asynchronously (seconds). Removing a property the person does not have succeeds and changes nothing, so repeating the call is safe. To remove several properties by distinct ID use Update Person Properties with unset instead. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `personId` | string | yes |  | Person ID (UUID). |
| `property` | string | yes |  | Property Key. |

Output fields:

- `personId`: Person ID
- `property`: Removed Property
- `deleted`: Deleted (boolean)

### `list_projects`

**List Projects.** Lists PostHog projects in the organization of the API key (the current organization), with id, name, organizationId, timezone and isCurrentConnection (true for the project this connection is set to; every other action works only on that project). Paged with limit (1-100, default 50) and offset (use nextOffset). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `50` | Limit. 1-100, default 50. |
| `offset` | number | no |  | Offset. Use nextOffset from the previous call. |

Output fields:

- `items`: Projects
- `items[].id`: Project ID (number)
- `items[].name`: Name
- `items[].organizationId`: Organization ID
- `items[].timezone`: Timezone
- `items[].isCurrentConnection`: Is Connection Project (boolean)
- `items[].createdAt`: Created At (datetime)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)

### `get_current_user`

**Get Current User.** Returns the PostHog user that owns the connection's Personal API Key: uuid, email, name, and the organization and project currently selected in their PostHog UI (which may differ from the connection project). Useful to check which account and organization the connection uses. Never returns keys or tokens. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `uuid`: User UUID
- `email`: Email
- `name`: Name
- `organizationId`: Organization ID
- `organizationName`: Organization Name
- `projectId`: Current Project ID (number)
- `projectName`: Current Project Name

### `get_cohort`

**Get Cohort.** Returns one PostHog cohort by numeric cohort id (from List Cohorts): name, description, isStatic, count (persons, null until calculated), isCalculating, raw filters and URL. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cohortId` | string | yes |  | Cohort ID. |

Output fields:

- `id`: Cohort ID (number)
- `name`: Name
- `description`: Description
- `isStatic`: Static (boolean)
- `count`: Persons (number)
- `isCalculating`: Calculating (boolean)
- `deleted`: Deleted (boolean)
- `filters`: Filters (raw)
- `createdAt`: Created At (datetime)
- `url`: URL (url)

### `create_cohort`

**Create Cohort.** Creates a PostHog cohort. With isStatic true it creates an empty static cohort; fill it with Add Persons to Static Cohort. Otherwise it creates a dynamic cohort of every person whose properties exactly equal all pairs in matchProperties (e.g. {"plan":"pro","country":"US"}); matchProperties is required for a dynamic cohort. PostHog calculates count in the background. Each call creates another cohort. Returns the cohort id. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `description` | string | no |  | Description. |
| `isStatic` | boolean | no | `false` | Static Cohort. Static cohorts hold a fixed list of persons you add yourself. |
| `matchProperties` | object | no |  | Match Person Properties. Dynamic cohorts only: persons whose properties equal all of these values. |

Output fields:

- `id`: Cohort ID (number)
- `name`: Name
- `description`: Description
- `isStatic`: Static (boolean)
- `count`: Persons (number)
- `isCalculating`: Calculating (boolean)
- `deleted`: Deleted (boolean)
- `filters`: Filters (raw)
- `createdAt`: Created At (datetime)
- `url`: URL (url)

### `add_persons_to_static_cohort`

**Add Persons to Static Cohort.** Adds persons to a static PostHog cohort (isStatic true; dynamic cohorts are rejected by PostHog). cohortId is the numeric id from List Cohorts or Create Cohort; personIds are person UUIDs (the id from Get Person), up to 1000 per call. Adding a person who is already in the cohort has no effect. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cohortId` | string | yes |  | Cohort ID. |
| `personIds` | array | yes |  | Person IDs. Person UUIDs. |

Output fields:

- `cohortId`: Cohort ID (number)
- `addedPersonIds`: Person IDs Sent
- `count`: Persons Sent (number)

### `get_annotation`

**Get Annotation.** Returns one PostHog annotation by numeric annotation id (from Create Annotation): content, dateMarker, scope and createdAt. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `annotationId` | string | yes |  | Annotation ID. |

Output fields:

- `id`: Annotation ID (number)
- `content`: Content
- `dateMarker`: Date (datetime)
- `scope`: Scope
- `createdAt`: Created At (datetime)

### `update_annotation`

**Update Annotation.** Updates one PostHog annotation by numeric annotation id. Only the fields you pass change: content (text), dateMarker (ISO 8601), scope (project or organization). Pass at least one. Returns the updated annotation. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `annotationId` | string | yes |  | Annotation ID. |
| `content` | string | no |  | Content. |
| `dateMarker` | ISO date-time string | no |  | Date. |
| `scope` | string | no |  | Scope. One of `"project"`, `"organization"`. |

Output fields:

- `id`: Annotation ID (number)
- `content`: Content
- `dateMarker`: Date (datetime)
- `scope`: Scope
- `createdAt`: Created At (datetime)

### `get_insight`

**Get Insight.** Gets one saved PostHog insight by numeric id or by its shortId (the code in the insight URL /insights/{shortId}), both from List Insights. Returns name, description, the query definition, dashboardIds, a link and the computed result. refresh: cache (default) returns the cached result if one exists (result may be null), blocking recalculates now (slower, uses query quota), none skips the result. Results larger than about 20,000 characters are cut and resultTruncated is true. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `insightId` | string | yes |  | Insight ID or Short ID. |
| `refresh` | string | no | `"cache"` | Refresh. One of `"cache"`, `"blocking"`, `"none"`. |

Output fields:

- `id`: Insight ID (number)
- `shortId`: Short ID
- `name`: Name
- `description`: Description
- `queryKind`: Query Kind
- `query`: Query (raw)
- `result`: Result
- `resultTruncated`: Result Truncated (boolean)
- `lastRefresh`: Last Refresh (datetime)
- `dashboardIds`: Dashboard IDs
- `favorited`: Favorited (boolean)
- `createdAt`: Created At (datetime)
- `lastModifiedAt`: Last Modified At (datetime)
- `url`: URL (url)

### `create_insight`

**Create Trends Insight.** Creates and saves a PostHog trends insight that counts one event over time, e.g. event "$pageview" with math dau for daily unique users. math: total (default, event count), dau, weekly_active, monthly_active. dateFrom is a relative range like -7d (default), -30d, -12m or a date YYYY-MM-DD. interval: hour, day (default), week, month. display: ActionsLineGraph (default), ActionsBar, BoldNumber, ActionsTable, ActionsPie. dashboardId (numeric, from List Dashboards or Create Dashboard) also adds it to that dashboard. Each call creates another insight. Returns id, shortId and a link; use Get Insight for the numbers. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `event` | string | yes | `"$pageview"` | Event. |
| `math` | string | no | `"total"` | Aggregation. One of `"total"`, `"dau"`, `"weekly_active"`, `"monthly_active"`. |
| `dateFrom` | string | no | `"-7d"` | Date From. e.g. -7d, -30d, 2026-01-01. |
| `interval` | string | no | `"day"` | Interval. One of `"hour"`, `"day"`, `"week"`, `"month"`. |
| `display` | string | no | `"ActionsLineGraph"` | Chart Type. One of `"ActionsLineGraph"`, `"ActionsBar"`, `"BoldNumber"`, `"ActionsTable"`, `"ActionsPie"`. |
| `description` | string | no |  | Description. |
| `dashboardId` | string | no |  | Dashboard ID. |

Output fields:

- `id`: Insight ID (number)
- `shortId`: Short ID
- `name`: Name
- `description`: Description
- `query`: Query (raw)
- `dashboardIds`: Dashboard IDs
- `createdAt`: Created At (datetime)
- `url`: URL (url)

### `get_dashboard`

**Get Dashboard.** Gets one PostHog dashboard by numeric dashboard id (from List Dashboards). Returns name, description, pinned, tags, a link and a summary of up to 100 tiles: each insight tile has insightId, insightShortId, insightName and queryKind; text tiles have text. Chart numbers are not included; pass an insightId to Get Insight for them. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dashboardId` | string | yes |  | Dashboard ID. |

Output fields:

- `id`: Dashboard ID (number)
- `name`: Name
- `description`: Description
- `pinned`: Pinned (boolean)
- `tags`: Tags
- `createdAt`: Created At (datetime)
- `createdBy`: Created By (email) (email)
- `tiles`: Tiles
- `tiles[].tileId`: Tile ID (number)
- `tiles[].type`: Type
- `tiles[].insightId`: Insight ID (number)
- `tiles[].insightShortId`: Insight Short ID
- `tiles[].insightName`: Insight Name
- `tiles[].queryKind`: Query Kind
- `tiles[].text`: Text
- `tiles[].lastRefresh`: Last Refresh (datetime)
- `tileCount`: Tile Count (number)
- `tilesTruncated`: Tiles Truncated (boolean)
- `url`: URL (url)

### `create_dashboard`

**Create Dashboard.** Creates an empty PostHog dashboard with a name, optional description and pinned flag (pinned shows it in the sidebar, default false). Add charts to it with Create Trends Insight and the returned dashboard id. Each call creates another dashboard, even with the same name. Returns the dashboard id and a link. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `description` | string | no |  | Description. |
| `pinned` | boolean | no | `false` | Pinned. |

Output fields:

- `id`: Dashboard ID (number)
- `name`: Name
- `description`: Description
- `pinned`: Pinned (boolean)
- `tags`: Tags
- `createdAt`: Created At (datetime)
- `url`: URL (url)

### `list_actions`

**List Actions.** Lists PostHog actions in the project: saved definitions that group events by rules (e.g. "Signed up" = $pageview on /welcome or a click on a button). Optionally filtered by name with search. Returns id, name, description, tags, stepCount (number of match rules) and a link, plus hasMore/nextOffset (limit 1-100). Use Get Action for the rules. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. |
| `limit` | number | no | `50` | Limit. 1-100, default 50. |
| `offset` | number | no |  | Offset. Use nextOffset from the previous call. |

Output fields:

- `items`: Actions
- `items[].id`: Action ID (number)
- `items[].name`: Name
- `items[].description`: Description
- `items[].tags`: Tags
- `items[].stepCount`: Match Rules (number)
- `items[].createdAt`: Created At (datetime)
- `items[].lastCalculatedAt`: Last Calculated At (datetime)
- `items[].url`: URL (url)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)

### `get_action`

**Get Action.** Gets one PostHog action (a saved definition grouping events) by numeric action id from List Actions. Returns name, description, tags, a link and steps: the match rules, any one of which makes an event count, each with event name, url and urlMatching (contains, exact, regex), CSS selector, element text, href and property filters. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `actionId` | string | yes |  | Action ID. |

Output fields:

- `id`: Action ID (number)
- `name`: Name
- `description`: Description
- `tags`: Tags
- `steps`: Match Rules
- `steps[].event`: Event
- `steps[].url`: URL
- `steps[].urlMatching`: URL Matching
- `steps[].selector`: CSS Selector
- `steps[].text`: Element Text
- `steps[].href`: Link Href
- `steps[].properties`: Property Filters
- `createdAt`: Created At (datetime)
- `createdBy`: Created By (email) (email)
- `lastCalculatedAt`: Last Calculated At (datetime)
- `url`: URL (url)

### `list_surveys`

**List Surveys.** Lists PostHog surveys in the project, optionally filtered by name with search. Returns id (use with Get Survey / Get Survey Stats), name, type, status (draft, running, complete, archived), questionCount and dates, plus hasMore/nextOffset for paging (limit 1-100). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. |
| `limit` | number | no | `50` | Limit. 1-100, default 50. |
| `offset` | number | no |  | Offset. Use nextOffset from the previous call. |

Output fields:

- `items`: Surveys
- `items[].id`: Survey ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].type`: Type
- `items[].status`: Status
- `items[].questionCount`: Questions (number)
- `items[].startDate`: Start Date (datetime)
- `items[].endDate`: End Date (datetime)
- `items[].responsesLimit`: Responses Limit (number)
- `items[].createdAt`: Created At (datetime)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)

### `get_survey`

**Get Survey.** Returns one PostHog survey by id (UUID from List Surveys): name, type, status (draft, running, complete, archived), questions (id, type, question text, choices), linked flag key, dates and responses limit. Use Get Survey Stats for response counts. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `surveyId` | string | yes |  | Survey ID. |

Output fields:

- `id`: Survey ID
- `name`: Name
- `description`: Description
- `type`: Type
- `status`: Status
- `questions`: Questions
- `questions[].id`: Question ID
- `questions[].type`: Type
- `questions[].question`: Question
- `questions[].choices`: Choices
- `linkedFlagKey`: Linked Flag Key
- `startDate`: Start Date (datetime)
- `endDate`: End Date (datetime)
- `responsesLimit`: Responses Limit (number)
- `createdAt`: Created At (datetime)
- `createdBy`: Created By (email) (email)

### `get_survey_stats`

**Get Survey Stats.** Returns response statistics for one PostHog survey (UUID from List Surveys): counts and unique persons for survey shown, sent (responses) and dismissed events, first/last seen, and response/dismissal rates in percent. Optional dateFrom/dateTo (ISO 8601) narrow the window; default is the whole survey lifetime. Does not return individual answers; use Run HogQL Query on "survey sent" events for those. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `surveyId` | string | yes |  | Survey ID. |
| `dateFrom` | string | no |  | From. ISO 8601 date-time. |
| `dateTo` | string | no |  | To. ISO 8601 date-time. |

Output fields:

- `surveyId`: Survey ID
- `shown`: Shown
- `shown.total`: Shown (total) (number)
- `shown.uniquePersons`: Shown (unique persons) (number)
- `shown.firstSeen`: Shown first (datetime)
- `shown.lastSeen`: Shown last (datetime)
- `sent`: Responses
- `sent.total`: Responses (total) (number)
- `sent.uniquePersons`: Responses (unique persons) (number)
- `sent.firstSeen`: Responses first (datetime)
- `sent.lastSeen`: Responses last (datetime)
- `dismissed`: Dismissed
- `dismissed.total`: Dismissed (total) (number)
- `dismissed.uniquePersons`: Dismissed (unique persons) (number)
- `dismissed.firstSeen`: Dismissed first (datetime)
- `dismissed.lastSeen`: Dismissed last (datetime)
- `responseRate`: Response Rate % (number)
- `dismissalRate`: Dismissal Rate % (number)
- `uniqueUsersResponseRate`: Unique Users Response Rate % (number)
- `uniqueUsersDismissalRate`: Unique Users Dismissal Rate % (number)
- `dateFrom`: From (datetime)
- `dateTo`: To (datetime)

### `list_experiments`

**List Experiments.** Lists PostHog experiments (A/B tests) in the project. Returns numeric id (use with Get Experiment Results), name, status (draft, running, stopped), featureFlagKey, metricCount, archived and dates, plus hasMore/nextOffset for paging (limit 1-100). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `50` | Limit. 1-100, default 50. |
| `offset` | number | no |  | Offset. Use nextOffset from the previous call. |

Output fields:

- `items`: Experiments
- `items[].id`: Experiment ID (number)
- `items[].name`: Name
- `items[].description`: Description
- `items[].status`: Status
- `items[].featureFlagKey`: Feature Flag Key
- `items[].metricCount`: Primary Metrics (number)
- `items[].archived`: Archived (boolean)
- `items[].startDate`: Start Date (datetime)
- `items[].endDate`: End Date (datetime)
- `items[].createdAt`: Created At (datetime)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)

### `get_experiment_results`

**Get Experiment Results.** Computes current results of one PostHog experiment (numeric id from List Experiments) for its first 5 primary metrics. Per metric: control and each test variant with exposures (samples), metric sum, chanceToWin (Bayesian) or pValue (frequentist), significant, interval and validationFailures (e.g. not-enough-exposures). A metric that fails to compute returns error instead of failing the action. Draft experiments return zero exposures. Read-only but runs a query per metric, so it can take several seconds. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `experimentId` | string | yes |  | Experiment ID. |

Output fields:

- `experimentId`: Experiment ID (number)
- `name`: Name
- `status`: Status
- `featureFlagKey`: Feature Flag Key
- `startDate`: Start Date (datetime)
- `endDate`: End Date (datetime)
- `metrics`: Metrics
- `metrics[].uuid`: Metric UUID
- `metrics[].name`: Metric
- `metrics[].metricType`: Metric Type
- `metrics[].error`: Error
- `metrics[].control`: Control
- `metrics[].control.key`: Variant
- `metrics[].control.samples`: Exposures (number)
- `metrics[].control.sum`: Metric Sum (number)
- `metrics[].control.chanceToWin`: Chance to Win (number)
- `metrics[].control.significant`: Significant (boolean)
- `metrics[].control.credibleInterval`: Interval
- `metrics[].control.pValue`: p-value (number)
- `metrics[].control.validationFailures`: Validation Failures
- `metrics[].variants`: Test Variants
- `metrics[].variants[].key`: Variant
- `metrics[].variants[].samples`: Exposures (number)
- `metrics[].variants[].sum`: Metric Sum (number)
- `metrics[].variants[].chanceToWin`: Chance to Win (number)
- `metrics[].variants[].significant`: Significant (boolean)
- `metrics[].variants[].credibleInterval`: Interval
- `metrics[].variants[].pValue`: p-value (number)
- `metrics[].variants[].validationFailures`: Validation Failures
- `totalMetrics`: Primary Metrics (number)
- `truncated`: Truncated (boolean)

### `list_groups`

**List Groups.** Lists PostHog groups (group analytics entities such as companies) of one group type. groupTypeIndex is 0-4, the index of the group type set up in the project (e.g. 0 = company). Optional search matches group key or name. Returns groupKey, properties and createdAt, plus hasMore/nextCursor; pass nextCursor back as cursor for the next page. Empty when the project has no group analytics. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupTypeIndex` | number | yes |  | Group Type Index. 0-4. |
| `search` | string | no |  | Search. |
| `cursor` | string | no |  | Cursor. Use nextCursor from the previous call. |

Output fields:

- `items`: Groups
- `items[].groupKey`: Group Key
- `items[].groupTypeIndex`: Group Type Index (number)
- `items[].properties`: Properties (an object whose keys vary)
- `items[].createdAt`: Created At (datetime)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `list_session_recordings`

**List Session Recordings.** Lists PostHog session replay recordings, newest first, optionally only for one person (personId = person UUID from Get Person) and after dateFrom (ISO 8601 or relative like -7d; PostHog default is the last 3 days). Returns minimal metadata per recording: id, distinctId, person, start/end time, duration and active seconds, click count, start URL, viewed. No replay content. hasMore/nextOffset for paging (limit 1-50). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `personId` | string | no |  | Person ID. Person UUID. |
| `dateFrom` | string | no |  | From. ISO 8601 or relative, e.g. -7d. |
| `limit` | number | no | `20` | Limit. 1-50, default 20. |
| `offset` | number | no |  | Offset. Use nextOffset from the previous call. |

Output fields:

- `items`: Recordings
- `items[].id`: Recording ID
- `items[].distinctId`: Distinct ID
- `items[].personId`: Person ID
- `items[].personEmail`: Person Email (email)
- `items[].startTime`: Start (datetime)
- `items[].endTime`: End (datetime)
- `items[].durationSeconds`: Duration (s) (number)
- `items[].activeSeconds`: Active (s) (number)
- `items[].clickCount`: Clicks (number)
- `items[].startUrl`: Start URL (url)
- `items[].viewed`: Viewed (boolean)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)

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
