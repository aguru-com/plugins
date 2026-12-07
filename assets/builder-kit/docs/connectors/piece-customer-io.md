# Customer.io

Create personalized journeys across all channels with our customer engagement platform.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-customer-io'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> Customer.io uses two kinds of keys:
>
> 1. **Tracking API key**: on the [Tracking API Keys](https://fly.customer.io/settings/api_credentials) tab, copy the **Site ID** and **API Key**.
> 2. **App API key**: on the [App API Keys](https://fly.customer.io/settings/api_credentials?keyType=app) tab, create a key and copy it.
>
> [Learn more about Customer.io credentials](https://customer.io/docs/accounts-and-workspaces/managing-credentials/).

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `region` | string | yes | `"us"` | Region. Where your Customer.io workspace is hosted. One of `"us"`, `"eu"`. |
| `track_site_id` | string | yes |  | Site ID. From your Tracking API key. |
| `track_api_key` | string | yes |  | Tracking API Key. The API key paired with the Site ID. |
| `api_bearer_token` | string | yes |  | App API Key. Used by the trigger and the App Custom API Call. |

## Actions

### `create_event`

**Create Event.** Sends a behavioral/tracking event for a specific person to Customer.io via the Track API, identified by id, email, or cio_id per the workspace setting. Use to record that a customer did something so it can drive campaigns or segments. Provide the event payload either as key-value pairs or a raw JSON object (body_type). Not idempotent: each call appends a new event, even with identical input. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customer_identifier` | string | yes |  | Customer Identifier. The person's ID, email or cio_id, depending on your workspace. |
| `event_name` | string | yes |  | Event Name. The name you use for this event in campaigns and segments. |
| `body_type` | string | no | `"key_value"` | Data Format. How you want to enter the event's data. One of `"key_value"`, `"json"`. |
| `body` | object | no |  | Event Data. An object whose fields depend on other inputs; the product shows them. |

### `custom_track_api_call`

**Track Custom API Call.** Call any Track API endpoint with your connection. Needs authentication.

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

### `custom_app_api_call`

**App Custom API Call.** Call any App API endpoint with your connection. Needs authentication.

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
