# Gender API

Predict gender from a first name, full name or email, and find the likely country of origin of a name, using Gender API.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-gender-api'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Your Gender API authentication token. Sign in at gender-api.com, open your account, go to Authentication Tokens and copy a token. New accounts must confirm their email before the token works.

## Actions

### `getGenderByFirstName`

**Get Gender by First Name.** Predicts the likely gender of a person from a single first name via the Gender API. Use when you have only a given name (not a full name); optionally pass an ISO 3166-1 alpha-2 country code and/or locale to improve accuracy for region-specific names. Costs 1 credit. Read-only lookup that is safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `first_name` | string | yes |  | First Name. The first name to query. |
| `country_code` | string | no |  | Country Code. ISO 3166-1 alpha-2 country code to improve accuracy (e.g., "US", "DE") |
| `locale` | string | no |  | Locale. Browser locale for localization (e.g., "en-US", "de-DE") |

Output fields:

- `gender`: Gender
- `probability`: Probability (number)
- `result_found`: Result Found (boolean)
- `first_name`: First Name
- `last_name`: Last Name
- `samples`: Samples (number)
- `country`: Country
- `credits_used`: Credits Used (number)
- `input`: Input
- `input.first_name`: First Name
- `input.last_name`: Last Name
- `input.full_name`: Full Name
- `input.country`: Country
- `input.locale`: Locale
- `details`: Details
- `details.credits_used`: Credits Used (number)
- `details.samples`: Samples (number)
- `details.country`: Country
- `details.first_name_sanitized`: First Name Sanitized
- `details.duration`: Duration

### `getGenderByFullName`

**Get Gender by Full Name.** Predicts the likely gender of a person from a full name (first and last) via the Gender API, which splits out the first and last name itself. Use when you have the complete name rather than only a given name; optionally pass an ISO 3166-1 alpha-2 country code and/or locale to improve accuracy. Costs 1 credit. Read-only lookup that is safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `full_name` | string | yes |  | Full Name. The full name (first and last name) to query. |
| `country_code` | string | no |  | Country Code. ISO 3166-1 alpha-2 country code to improve accuracy (e.g., "US", "DE") |
| `locale` | string | no |  | Locale. Browser locale for localization (e.g., "en-US", "de-DE") |

Output fields:

- `gender`: Gender
- `probability`: Probability (number)
- `result_found`: Result Found (boolean)
- `first_name`: First Name
- `last_name`: Last Name
- `samples`: Samples (number)
- `country`: Country
- `credits_used`: Credits Used (number)
- `input`: Input
- `input.first_name`: First Name
- `input.last_name`: Last Name
- `input.full_name`: Full Name
- `input.country`: Country
- `input.locale`: Locale
- `details`: Details
- `details.credits_used`: Credits Used (number)
- `details.samples`: Samples (number)
- `details.country`: Country
- `details.first_name_sanitized`: First Name Sanitized
- `details.duration`: Duration

### `getGenderByEmail`

**Get Gender by Email.** Predicts the likely gender of a person from an email address via the Gender API, which extracts the name from the local part (e.g. jane.doe@example.com). Use when you only have an email and no name; optionally pass an ISO 3166-1 alpha-2 country code and/or locale. Costs 1 credit. Read-only lookup that is safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. The email address to query (e.g., "jane.doe@example.com") |
| `country_code` | string | no |  | Country Code. ISO 3166-1 alpha-2 country code to improve accuracy (e.g., "US", "DE") |
| `locale` | string | no |  | Locale. Browser locale for localization (e.g., "en-US", "de-DE") |

Output fields:

- `gender`: Gender
- `probability`: Probability (number)
- `result_found`: Result Found (boolean)
- `first_name`: First Name
- `last_name`: Last Name
- `samples`: Samples (number)
- `country`: Country
- `credits_used`: Credits Used (number)

### `getCountryOfOrigin`

**Get Country of Origin.** Estimates the most likely countries of origin (up to 25, with probabilities), the language of origin and the meaning of a name via the Gender API. Choose the input type (first_name, full_name or email) and pass the value. Costs 2 credits per call. Read-only lookup that is safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `input_type` | string | yes | `"first_name"` | Input Type. What kind of value you are providing. One of `"first_name"`, `"full_name"`, `"email"`. |
| `value` | string | yes |  | Value. The first name, full name or email address to look up. |

Output fields:

- `first_name`: First Name
- `gender`: Gender
- `probability`: Gender Probability (number)
- `result_found`: Result Found (boolean)
- `country_of_origin`: Countries of Origin
- `country_of_origin[].country`: Country Code
- `country_of_origin[].country_name`: Country Name
- `country_of_origin[].probability`: Probability (number)
- `country_of_origin[].continental_region`: Continental Region
- `country_of_origin[].statistical_region`: Statistical Region
- `language_of_origin`: Language of Origin
- `meaning`: Meaning
- `country_of_origin_map_url`: Map URL (url)
- `credits_used`: Credits Used (number)

### `getStatistics`

**Get Statistics.** Retrieves the Gender API account statistics, including remaining credits, whether the limit is reached and last month usage. Use to check quota before running batches of name lookups. Takes no input, costs no credits; read-only and safe to repeat. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `remaining_credits`: Remaining Credits (number)
- `is_limit_reached`: Limit Reached (boolean)
- `usage_last_month`: Usage Last Month
- `usage_last_month.date`: Month
- `usage_last_month.credits_used`: Credits Used (number)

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
