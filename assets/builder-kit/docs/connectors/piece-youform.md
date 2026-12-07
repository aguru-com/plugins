# Youform

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-youform'
```

Categories: FORMS_AND_SURVEYS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Token

> Find your API token in Youform under [Account Settings](https://app.youform.com/account).

## Actions

### `youform_list_forms`

**List Forms.** Lists one page of the account's forms with their ID, slug, name, closed state and submission count. Use it to find the form slug that Get Form and List Submissions take. Page through with Page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `current_page` and `last_page` to page through. |

Output fields:

- `data`: Forms
- `data[].id`: Form ID
- `data[].slug`: Slug
- `data[].name`: Name
- `data[].closed`: Closed
- `data[].submissions_count`: Submissions Count (number)
- `data[].created_at`: Created At (datetime)
- `data[].updated_at`: Updated At (datetime)
- `current_page`: Current Page (number)
- `last_page`: Last Page (number)
- `per_page`: Per Page (number)
- `total`: Total (number)
- `from`: From (number)
- `to`: To (number)
- `next_page_url`: Next Page URL (url)
- `prev_page_url`: Previous Page URL (url)

### `youform_get_form`

**Get Form.** Gets one form by slug (from List Forms), including its published questions (`fields.blocks`, whose block ids are the answer keys in List Submissions; `draft_fields` holds unpublished edits), settings, hidden fields and submission count. Returns found: false when no form has that slug. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formSlug` | string | yes |  | Form Slug. The form's slug, e.g. "kyir3qrg" (the `slug` field from List Forms, also the last part of the form's share link). |

Output fields:

- `found`: Found (boolean)
- `form`: Form
- `form.id`: Form ID
- `form.slug`: Slug
- `form.name`: Name
- `form.description`: Description
- `form.type`: Type
- `form.user_id`: User ID
- `form.workspace_id`: Workspace ID
- `form.fields`: Published Questions
- `form.fields.blocks`: Blocks
- `form.fields.blocks[].id`: Block ID
- `form.fields.blocks[].type`: Type
- `form.fields.blocks[].title`: Title
- `form.fields.blocks[].question`: Question
- `form.fields.blocks[].description`: Description
- `form.fields.blocks[].placeholder`: Placeholder
- `form.fields.blocks[].position`: Position (number)
- `form.fields.blocks[].is_email`: Is Email (boolean)
- `form.fields.blocks[].validate_email`: Validate Email (boolean)
- `form.fields.blocks[].is_last`: Is Last (boolean)
- `form.fields.blocks[].cta_text`: Button Text
- `form.fields.blocks[].cta_link`: Button Link
- `form.fields.blocks[].post_submission_action`: Post Submission Action
- `form.draft_fields`: Draft Questions
- `form.draft_fields.blocks`: Blocks
- `form.draft_fields.blocks[].id`: Block ID
- `form.draft_fields.blocks[].type`: Type
- `form.draft_fields.blocks[].title`: Title
- `form.draft_fields.blocks[].question`: Question
- `form.draft_fields.blocks[].description`: Description
- `form.draft_fields.blocks[].placeholder`: Placeholder
- `form.draft_fields.blocks[].position`: Position (number)
- `form.draft_fields.blocks[].is_email`: Is Email (boolean)
- `form.draft_fields.blocks[].validate_email`: Validate Email (boolean)
- `form.draft_fields.blocks[].is_last`: Is Last (boolean)
- `form.draft_fields.blocks[].cta_text`: Button Text
- `form.draft_fields.blocks[].cta_link`: Button Link
- `form.draft_fields.blocks[].post_submission_action`: Post Submission Action
- `form.variables`: Variables
- `form.hidden_fields`: Hidden Fields
- `form.messages`: Messages
- `form.default_language`: Default Language
- `form.settings`: Settings
- `form.settings.reply_to`: Reply To
- `form.settings.reply_to.block_id`: Block ID
- `form.closed`: Closed
- `form.close_by_date`: Close By Date (datetime)
- `form.close_by_submissions`: Close By Submissions (number)
- `form.is_published`: Is Published (boolean)
- `form.never_published`: Never Published (boolean)
- `form.published_at`: Published At (datetime)
- `form.page_url`: Page URL (url)
- `form.custom_url`: Custom URL (url)
- `form.webhook_url`: Webhook URL (url)
- `form.submissions_count`: Submissions Count (number)
- `form.analytics`: Analytics
- `form.analytics.views`: Views (number)
- `form.analytics.starts`: Starts (number)
- `form.analytics.submissions`: Submissions (number)
- `form.analytics.avg_completion_time`: Average Completion Time (number)
- `form.refill_link_enabled`: Refill Link Enabled
- `form.report_sharing_enabled`: Report Sharing Enabled (number)
- `form.email_notification`: Email Notification
- `form.google_sheet_id`: Google Sheet ID
- `form.slack_channel`: Slack Channel
- `form.notion_database_id`: Notion Database ID
- `form.created_at`: Created At (datetime)
- `form.updated_at`: Updated At (datetime)
- `form.deleted_at`: Deleted At (datetime)

### `youform_list_submissions`

**List Submissions.** Lists one page of a form's submissions (form slug from List Forms) with each submission's ID, answers, completion state and refill-link state, oldest first unless Sort Order says otherwise. Partial only needs a Youform Pro plan; other plans get an error for it. Page through with Page using the returned `current_page` and `last_page`. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formSlug` | string | yes |  | Form Slug. The form's slug, e.g. "kyir3qrg" (the `slug` field from List Forms, also the last part of the form's share link). |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `current_page` and `last_page` to page through. |
| `limit` | number | no |  | Limit. Submissions per page, 1-100. Defaults to 20. |
| `sortOrder` | string | no |  | Sort Order. Order by submission time. Defaults to oldest first. One of `"asc"`, `"desc"`. |
| `isComplete` | string | no |  | Completion. Complete or partial submissions only. Partial needs Pro. Unset returns all. One of `"true"`, `"false"`. |

Output fields:

- `data`: Submissions
- `data[].id`: Submission ID
- `data[].uid`: Submission UID
- `data[].form_id`: Form ID
- `data[].data`: Answers (an object whose keys vary)
- `data[].is_complete`: Is Complete (number)
- `data[].is_test`: Is Test (number)
- `data[].refill_link_enabled`: Refill Link Enabled
- `data[].started_at`: Started At (datetime)
- `data[].completed_at`: Completed At (datetime)
- `data[].created_at`: Created At (datetime)
- `data[].updated_at`: Updated At (datetime)
- `data[].deleted_at`: Deleted At (datetime)
- `data[].session_id`: Session ID
- `data[].country_code`: Country Code
- `data[].device_type`: Device Type
- `data[].platform`: Platform
- `data[].platform_version`: Platform Version
- `data[].browser`: Browser
- `data[].browser_version`: Browser Version
- `data[].user_agent`: User Agent
- `current_page`: Current Page (number)
- `last_page`: Last Page (number)
- `per_page`: Per Page (number)
- `total`: Total (number)
- `from`: From (number)
- `to`: To (number)
- `next_page_url`: Next Page URL (url)
- `prev_page_url`: Previous Page URL (url)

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
