# Netlify

Netlify is a platform for building and deploying websites and apps.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-netlify'
```

Categories: DEVELOPER_TOOLS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> To authenticate with Netlify:
>
> 1. Go to your Netlify user settings
> 2. Navigate to "Applications" → "OAuth applications"
> 3. Click "New OAuth application"
> 4. Add https://cloud.activepieces.com/redirect to authorized redirect URIs
> 5. Copy the Client ID and Client Secret
> 6. Use the OAuth2 flow below
>
> **Note:** If your team uses SAML SSO, you must grant access to the team when generating your token.

## Actions

### `list_sites`

**List Sites.** Lists the Netlify sites the connected user can access across all teams, one page at a time (Per Page up to 100; ask for the next page when a full page comes back), optionally filtered by part of the site name. Each site has its ID, name, URLs, team and published deploy; use the ID with the other Netlify actions. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Name Contains. Only sites whose name contains this text. |
| `page` | number | no | `1` | Page. Page number, starting at 1. |
| `perPage` | number | no | `50` | Per Page. Items per page, 1-100. |

Output fields:

- `[].id`: Site ID
- `[].name`: Name
- `[].state`: State
- `[].plan`: Plan
- `[].url`: URL (url)
- `[].ssl_url`: HTTPS URL (url)
- `[].admin_url`: Admin URL (url)
- `[].custom_domain`: Custom Domain
- `[].domain_aliases`: Domain Aliases
- `[].screenshot_url`: Screenshot (image)
- `[].account_id`: Team ID
- `[].account_name`: Team Name
- `[].account_slug`: Team Slug
- `[].git_provider`: Git Provider
- `[].force_ssl`: Force HTTPS (boolean)
- `[].managed_dns`: Netlify DNS (boolean)
- `[].build_settings`: Build Settings
- `[].build_settings.repo_url`: Repository URL (url)
- `[].build_settings.repo_branch`: Production Branch
- `[].build_settings.cmd`: Build Command
- `[].build_settings.dir`: Publish Directory
- `[].build_settings.base`: Base Directory
- `[].build_settings.stop_builds`: Builds Stopped (boolean)
- `[].published_deploy`: Published Deploy
- `[].published_deploy.id`: Deploy ID
- `[].published_deploy.state`: State
- `[].published_deploy.branch`: Branch
- `[].published_deploy.commit_ref`: Commit
- `[].published_deploy.published_at`: Published At (datetime)
- `[].created_at`: Created At (datetime)
- `[].updated_at`: Updated At (datetime)

### `get_site`

**Get Site.** Gets one Netlify site with its URLs, custom domain, team, build settings and currently published deploy. Use it to read a site's configuration or find which deploy is live; use List Site Deploys for history. Environment variables are not included (use List Environment Variables). Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. The site to get. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Site ID
- `name`: Name
- `state`: State
- `plan`: Plan
- `url`: URL (url)
- `ssl_url`: HTTPS URL (url)
- `admin_url`: Admin URL (url)
- `custom_domain`: Custom Domain
- `domain_aliases`: Domain Aliases
- `screenshot_url`: Screenshot (image)
- `account_id`: Team ID
- `account_name`: Team Name
- `account_slug`: Team Slug
- `git_provider`: Git Provider
- `force_ssl`: Force HTTPS (boolean)
- `managed_dns`: Netlify DNS (boolean)
- `build_settings`: Build Settings
- `build_settings.repo_url`: Repository URL (url)
- `build_settings.repo_branch`: Production Branch
- `build_settings.cmd`: Build Command
- `build_settings.dir`: Publish Directory
- `build_settings.base`: Base Directory
- `build_settings.stop_builds`: Builds Stopped (boolean)
- `published_deploy`: Published Deploy
- `published_deploy.id`: Deploy ID
- `published_deploy.state`: State
- `published_deploy.branch`: Branch
- `published_deploy.commit_ref`: Commit
- `published_deploy.published_at`: Published At (datetime)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `get_site_by_id`

**Get Site by ID.** Gets one Netlify site with its URLs, custom domain, team, build settings and currently published deploy. Use it to read a site's configuration or find which deploy is live; use List Site Deploys for history. Environment variables are not included (use List Environment Variables). Read-only. Get the site ID from List Sites. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. The Netlify site ID (API ID, a UUID) or the site domain such as my-site.netlify.app. Use List Sites to find it. |

Output fields:

- `id`: Site ID
- `name`: Name
- `state`: State
- `plan`: Plan
- `url`: URL (url)
- `ssl_url`: HTTPS URL (url)
- `admin_url`: Admin URL (url)
- `custom_domain`: Custom Domain
- `domain_aliases`: Domain Aliases
- `screenshot_url`: Screenshot (image)
- `account_id`: Team ID
- `account_name`: Team Name
- `account_slug`: Team Slug
- `git_provider`: Git Provider
- `force_ssl`: Force HTTPS (boolean)
- `managed_dns`: Netlify DNS (boolean)
- `build_settings`: Build Settings
- `build_settings.repo_url`: Repository URL (url)
- `build_settings.repo_branch`: Production Branch
- `build_settings.cmd`: Build Command
- `build_settings.dir`: Publish Directory
- `build_settings.base`: Base Directory
- `build_settings.stop_builds`: Builds Stopped (boolean)
- `published_deploy`: Published Deploy
- `published_deploy.id`: Deploy ID
- `published_deploy.state`: State
- `published_deploy.branch`: Branch
- `published_deploy.commit_ref`: Commit
- `published_deploy.published_at`: Published At (datetime)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `start_deploy`

**Start Deploy.** Starts a new build of one Netlify site from its linked Git repository's production branch, optionally clearing the build cache first. Returns the build with its deploy_id; follow progress with Get Deploy. Each call queues another build, so do not retry blindly. The site must be linked to a repository. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. The site to build and deploy. A value the product loads from the provider, such as an id; write the value itself. |
| `clearCache` | boolean | no | `false` | Clear Build Cache. Clear the build cache before building. |

Output fields:

- `id`: Build ID
- `deploy_id`: Deploy ID
- `sha`: Commit
- `done`: Done (boolean)
- `error`: Error
- `created_at`: Created At (datetime)

### `start_deploy_by_id`

**Start Deploy by Site ID.** Starts a new build of one Netlify site from its linked Git repository's production branch, optionally clearing the build cache first. Returns the build with its deploy_id; follow progress with Get Deploy. Each call queues another build, so do not retry blindly. The site must be linked to a repository. Get the site ID from List Sites. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. The Netlify site ID (API ID, a UUID) or the site domain such as my-site.netlify.app. Use List Sites to find it. |
| `clearCache` | boolean | no | `false` | Clear Build Cache. Clear the build cache before building. |

Output fields:

- `id`: Build ID
- `deploy_id`: Deploy ID
- `sha`: Commit
- `done`: Done (boolean)
- `error`: Error
- `created_at`: Created At (datetime)

### `list_site_deploys`

**List Site Deploys.** Lists the deploys of one Netlify site, newest first, one page at a time (Per Page up to 100; ask for the next page when a full page comes back). Each deploy has its ID, state, branch, commit, context and URLs; pass an ID to Get Deploy, Cancel Deploy, Restore Deploy or Lock Deploy. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. The site whose deploys to list. A value the product loads from the provider, such as an id; write the value itself. |
| `page` | number | no | `1` | Page. Page number, starting at 1. |
| `perPage` | number | no | `100` | Per Page. Items per page, 1-100. |

Output fields:

- `[].id`: Deploy ID
- `[].site_id`: Site ID
- `[].build_id`: Build ID
- `[].state`: State
- `[].name`: Site Name
- `[].title`: Title
- `[].context`: Context
- `[].branch`: Branch
- `[].commit_ref`: Commit
- `[].commit_url`: Commit URL (url)
- `[].commit_message`: Commit Message
- `[].error_message`: Error Message
- `[].url`: Site URL (url)
- `[].ssl_url`: Site HTTPS URL (url)
- `[].deploy_url`: Deploy URL (url)
- `[].deploy_ssl_url`: Deploy HTTPS URL (url)
- `[].admin_url`: Admin URL (url)
- `[].screenshot_url`: Screenshot (image)
- `[].review_id`: Pull Request Number (number)
- `[].review_url`: Pull Request URL (url)
- `[].framework`: Framework
- `[].locked`: Locked (boolean)
- `[].skipped`: Skipped (boolean)
- `[].manual_deploy`: Manual Deploy (boolean)
- `[].deploy_source`: Source
- `[].deploy_time`: Build Time (Seconds) (number)
- `[].user_id`: User ID
- `[].created_at`: Created At (datetime)
- `[].updated_at`: Updated At (datetime)
- `[].published_at`: Published At (datetime)

### `list_site_deploys_by_id`

**List Site Deploys by Site ID.** Lists the deploys of one Netlify site, newest first, one page at a time (Per Page up to 100; ask for the next page when a full page comes back). Each deploy has its ID, state, branch, commit, context and URLs; pass an ID to Get Deploy, Cancel Deploy, Restore Deploy or Lock Deploy. Read-only. Get the site ID from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. The Netlify site ID (API ID, a UUID) or the site domain such as my-site.netlify.app. Use List Sites to find it. |
| `page` | number | no | `1` | Page. Page number, starting at 1. |
| `perPage` | number | no | `20` | Per Page. Items per page, 1-100. |

Output fields:

- `[].id`: Deploy ID
- `[].site_id`: Site ID
- `[].build_id`: Build ID
- `[].state`: State
- `[].name`: Site Name
- `[].title`: Title
- `[].context`: Context
- `[].branch`: Branch
- `[].commit_ref`: Commit
- `[].commit_url`: Commit URL (url)
- `[].commit_message`: Commit Message
- `[].error_message`: Error Message
- `[].url`: Site URL (url)
- `[].ssl_url`: Site HTTPS URL (url)
- `[].deploy_url`: Deploy URL (url)
- `[].deploy_ssl_url`: Deploy HTTPS URL (url)
- `[].admin_url`: Admin URL (url)
- `[].screenshot_url`: Screenshot (image)
- `[].review_id`: Pull Request Number (number)
- `[].review_url`: Pull Request URL (url)
- `[].framework`: Framework
- `[].locked`: Locked (boolean)
- `[].skipped`: Skipped (boolean)
- `[].manual_deploy`: Manual Deploy (boolean)
- `[].deploy_source`: Source
- `[].deploy_time`: Build Time (Seconds) (number)
- `[].user_id`: User ID
- `[].created_at`: Created At (datetime)
- `[].updated_at`: Updated At (datetime)
- `[].published_at`: Published At (datetime)

### `get_deploy`

**Get Deploy.** Gets one Netlify deploy by deploy ID with its state (enqueued, building, ready, error, cancelled…), error message, branch, commit, context and preview URL. Use it to check whether a build started by Start Deploy has finished. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `deployId` | string | yes |  | Deploy ID. The Netlify deploy ID, e.g. 6512f0c1a2b3c40008d9e123 (from List Site Deploys or a deploy trigger). |

Output fields:

- `id`: Deploy ID
- `site_id`: Site ID
- `build_id`: Build ID
- `state`: State
- `name`: Site Name
- `title`: Title
- `context`: Context
- `branch`: Branch
- `commit_ref`: Commit
- `commit_url`: Commit URL (url)
- `commit_message`: Commit Message
- `error_message`: Error Message
- `url`: Site URL (url)
- `ssl_url`: Site HTTPS URL (url)
- `deploy_url`: Deploy URL (url)
- `deploy_ssl_url`: Deploy HTTPS URL (url)
- `admin_url`: Admin URL (url)
- `screenshot_url`: Screenshot (image)
- `review_id`: Pull Request Number (number)
- `review_url`: Pull Request URL (url)
- `framework`: Framework
- `locked`: Locked (boolean)
- `skipped`: Skipped (boolean)
- `manual_deploy`: Manual Deploy (boolean)
- `deploy_source`: Source
- `deploy_time`: Build Time (Seconds) (number)
- `user_id`: User ID
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `published_at`: Published At (datetime)

### `cancel_deploy`

**Cancel Deploy.** Cancels one Netlify deploy that is still enqueued or building; the build stops and cannot be resumed (start a new one with Start Deploy). Fails if the deploy has already finished. Returns the cancelled deploy. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `deployId` | string | yes |  | Deploy ID. The ID of the queued or building deploy to cancel. |

Output fields:

- `id`: Deploy ID
- `site_id`: Site ID
- `build_id`: Build ID
- `state`: State
- `name`: Site Name
- `title`: Title
- `context`: Context
- `branch`: Branch
- `commit_ref`: Commit
- `commit_url`: Commit URL (url)
- `commit_message`: Commit Message
- `error_message`: Error Message
- `url`: Site URL (url)
- `ssl_url`: Site HTTPS URL (url)
- `deploy_url`: Deploy URL (url)
- `deploy_ssl_url`: Deploy HTTPS URL (url)
- `admin_url`: Admin URL (url)
- `screenshot_url`: Screenshot (image)
- `review_id`: Pull Request Number (number)
- `review_url`: Pull Request URL (url)
- `framework`: Framework
- `locked`: Locked (boolean)
- `skipped`: Skipped (boolean)
- `manual_deploy`: Manual Deploy (boolean)
- `deploy_source`: Source
- `deploy_time`: Build Time (Seconds) (number)
- `user_id`: User ID
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `published_at`: Published At (datetime)

### `restore_deploy`

**Publish Deploy (Rollback).** Publishes an existing, successfully built Netlify deploy as the live production version of its site, e.g. to roll back to an earlier deploy after a bad release. The site is looked up from the deploy. Publishing the deploy that is already live changes nothing; to undo, publish the previous deploy again. Returns the published deploy. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `deployId` | string | yes |  | Deploy ID. The ID of the deploy to publish (from List Site Deploys). |

Output fields:

- `id`: Deploy ID
- `site_id`: Site ID
- `build_id`: Build ID
- `state`: State
- `name`: Site Name
- `title`: Title
- `context`: Context
- `branch`: Branch
- `commit_ref`: Commit
- `commit_url`: Commit URL (url)
- `commit_message`: Commit Message
- `error_message`: Error Message
- `url`: Site URL (url)
- `ssl_url`: Site HTTPS URL (url)
- `deploy_url`: Deploy URL (url)
- `deploy_ssl_url`: Deploy HTTPS URL (url)
- `admin_url`: Admin URL (url)
- `screenshot_url`: Screenshot (image)
- `review_id`: Pull Request Number (number)
- `review_url`: Pull Request URL (url)
- `framework`: Framework
- `locked`: Locked (boolean)
- `skipped`: Skipped (boolean)
- `manual_deploy`: Manual Deploy (boolean)
- `deploy_source`: Source
- `deploy_time`: Build Time (Seconds) (number)
- `user_id`: User ID
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `published_at`: Published At (datetime)

### `lock_deploy`

**Lock Deploy.** Locks one Netlify deploy: the site keeps serving it and stops auto-publishing new production builds until Unlock Deploy is run. Use it to freeze the live version. Locking an already locked deploy changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `deployId` | string | yes |  | Deploy ID. The ID of the deploy to lock, usually the one currently published. |

Output fields:

- `id`: Deploy ID
- `site_id`: Site ID
- `build_id`: Build ID
- `state`: State
- `name`: Site Name
- `title`: Title
- `context`: Context
- `branch`: Branch
- `commit_ref`: Commit
- `commit_url`: Commit URL (url)
- `commit_message`: Commit Message
- `error_message`: Error Message
- `url`: Site URL (url)
- `ssl_url`: Site HTTPS URL (url)
- `deploy_url`: Deploy URL (url)
- `deploy_ssl_url`: Deploy HTTPS URL (url)
- `admin_url`: Admin URL (url)
- `screenshot_url`: Screenshot (image)
- `review_id`: Pull Request Number (number)
- `review_url`: Pull Request URL (url)
- `framework`: Framework
- `locked`: Locked (boolean)
- `skipped`: Skipped (boolean)
- `manual_deploy`: Manual Deploy (boolean)
- `deploy_source`: Source
- `deploy_time`: Build Time (Seconds) (number)
- `user_id`: User ID
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `published_at`: Published At (datetime)

### `unlock_deploy`

**Unlock Deploy.** Unlocks one Netlify deploy so the site auto-publishes new production builds again (the next successful build goes live). Unlocking a deploy that is not locked changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `deployId` | string | yes |  | Deploy ID. The ID of the locked deploy. |

Output fields:

- `id`: Deploy ID
- `site_id`: Site ID
- `build_id`: Build ID
- `state`: State
- `name`: Site Name
- `title`: Title
- `context`: Context
- `branch`: Branch
- `commit_ref`: Commit
- `commit_url`: Commit URL (url)
- `commit_message`: Commit Message
- `error_message`: Error Message
- `url`: Site URL (url)
- `ssl_url`: Site HTTPS URL (url)
- `deploy_url`: Deploy URL (url)
- `deploy_ssl_url`: Deploy HTTPS URL (url)
- `admin_url`: Admin URL (url)
- `screenshot_url`: Screenshot (image)
- `review_id`: Pull Request Number (number)
- `review_url`: Pull Request URL (url)
- `framework`: Framework
- `locked`: Locked (boolean)
- `skipped`: Skipped (boolean)
- `manual_deploy`: Manual Deploy (boolean)
- `deploy_source`: Source
- `deploy_time`: Build Time (Seconds) (number)
- `user_id`: User ID
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `published_at`: Published At (datetime)

### `list_files`

**List Files.** Lists every file served by the currently published deploy of one Netlify site, with path, MIME type, size and SHA-1. Use it to check whether a page or asset is live. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. The site whose files to list. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `[].id`: File ID
- `[].path`: Path
- `[].mime_type`: MIME Type
- `[].size`: Size (filesize)
- `[].sha`: SHA-1
- `[].deploy_id`: Deploy ID

### `list_files_by_id`

**List Files by Site ID.** Lists every file served by the currently published deploy of one Netlify site, with path, MIME type, size and SHA-1. Use it to check whether a page or asset is live. Read-only. Get the site ID from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. The Netlify site ID (API ID, a UUID) or the site domain such as my-site.netlify.app. Use List Sites to find it. |

Output fields:

- `[].id`: File ID
- `[].path`: Path
- `[].mime_type`: MIME Type
- `[].size`: Size (filesize)
- `[].sha`: SHA-1
- `[].deploy_id`: Deploy ID

### `list_forms`

**List Forms.** Lists the Netlify Forms detected on one site with their ID, name, field names and submission count. Use a form ID with List Form Submissions. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. The site whose forms to list. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `[].id`: Form ID
- `[].name`: Name
- `[].site_id`: Site ID
- `[].submission_count`: Submissions (number)
- `[].paths`: Pages
- `[].fields`: Fields
- `[].fields[].name`: Name
- `[].fields[].type`: Type
- `[].created_at`: Created At (datetime)

### `list_forms_by_id`

**List Forms by Site ID.** Lists the Netlify Forms detected on one site with their ID, name, field names and submission count. Use a form ID with List Form Submissions. Read-only. Get the site ID from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. The Netlify site ID (API ID, a UUID) or the site domain such as my-site.netlify.app. Use List Sites to find it. |

Output fields:

- `[].id`: Form ID
- `[].name`: Name
- `[].site_id`: Site ID
- `[].submission_count`: Submissions (number)
- `[].paths`: Pages
- `[].fields`: Fields
- `[].fields[].name`: Name
- `[].fields[].type`: Type
- `[].created_at`: Created At (datetime)

### `list_form_submissions`

**List Form Submissions.** Lists the verified submissions of one Netlify form, newest first, one page at a time (Per Page up to 100; ask for the next page when a full page comes back). Each submission has its number, email, name, submitted field values and time. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. The site the form belongs to. A value the product loads from the provider, such as an id; write the value itself. |
| `formId` | string | yes |  | Form. The form whose submissions to list. A value the product loads from the provider, such as an id; write the value itself. |
| `page` | number | no | `1` | Page. Page number, starting at 1. |
| `perPage` | number | no | `100` | Per Page. Items per page, 1-100. |

Output fields:

- `[].id`: Submission ID
- `[].number`: Number (number)
- `[].form_id`: Form ID
- `[].form_name`: Form Name
- `[].email`: Email (email)
- `[].name`: Name
- `[].first_name`: First Name
- `[].last_name`: Last Name
- `[].company`: Company
- `[].summary`: Summary
- `[].body`: Message
- `[].title`: Title
- `[].data`: Submitted Fields (an object whose keys vary)
- `[].human_fields`: Fields by Label (an object whose keys vary)
- `[].site_name`: Site Name
- `[].site_url`: Site URL (url)
- `[].created_at`: Submitted At (datetime)

### `list_form_submissions_by_id`

**List Form Submissions by Form ID.** Lists the verified submissions of one Netlify form, newest first, one page at a time (Per Page up to 100; ask for the next page when a full page comes back). Each submission has its number, email, name, submitted field values and time. Read-only. Get the form ID from List Forms. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. The Netlify form ID. Use List Forms to find it. |
| `page` | number | no | `1` | Page. Page number, starting at 1. |
| `perPage` | number | no | `20` | Per Page. Items per page, 1-100. |

Output fields:

- `[].id`: Submission ID
- `[].number`: Number (number)
- `[].form_id`: Form ID
- `[].form_name`: Form Name
- `[].email`: Email (email)
- `[].name`: Name
- `[].first_name`: First Name
- `[].last_name`: Last Name
- `[].company`: Company
- `[].summary`: Summary
- `[].body`: Message
- `[].title`: Title
- `[].data`: Submitted Fields (an object whose keys vary)
- `[].human_fields`: Fields by Label (an object whose keys vary)
- `[].site_name`: Site Name
- `[].site_url`: Site URL (url)
- `[].created_at`: Submitted At (datetime)

### `list_env_vars`

**List Environment Variables.** Lists the environment variables of one Netlify site (site-level and team-level ones that apply to it) with key, scopes, secret flag and the value per deploy context; secret values come back empty. Optionally filter by deploy context or scope. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. The site whose variables to list. A value the product loads from the provider, such as an id; write the value itself. |
| `context` | string | no |  | Deploy Context. Only variables with a value for this context. One of `"all"`, `"production"`, `"deploy-preview"`, `"branch-deploy"`, `"dev"`. |
| `scope` | string | no |  | Scope. Only variables available in this scope. One of `"builds"`, `"functions"`, `"runtime"`, `"post-processing"`. |

Output fields:

- `[].key`: Key
- `[].scopes`: Scopes
- `[].is_secret`: Secret (boolean)
- `[].values`: Values
- `[].values[].id`: Value ID
- `[].values[].context`: Deploy Context
- `[].values[].context_parameter`: Branch
- `[].values[].value`: Value
- `[].updated_at`: Updated At (datetime)
- `[].updated_by`: Updated By
- `[].updated_by.full_name`: Name
- `[].updated_by.email`: Email (email)

### `list_env_vars_by_id`

**List Environment Variables by Site ID.** Lists the environment variables of one Netlify site (site-level and team-level ones that apply to it) with key, scopes, secret flag and the value per deploy context; secret values come back empty. Optionally filter by deploy context or scope. Read-only. Get the site ID from List Sites. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. The Netlify site ID (API ID, a UUID) or the site domain such as my-site.netlify.app. Use List Sites to find it. |
| `context` | string | no |  | Deploy Context. Only variables with a value for this context. One of `"all"`, `"production"`, `"deploy-preview"`, `"branch-deploy"`, `"dev"`. |
| `scope` | string | no |  | Scope. Only variables available in this scope. One of `"builds"`, `"functions"`, `"runtime"`, `"post-processing"`. |

Output fields:

- `[].key`: Key
- `[].scopes`: Scopes
- `[].is_secret`: Secret (boolean)
- `[].values`: Values
- `[].values[].id`: Value ID
- `[].values[].context`: Deploy Context
- `[].values[].context_parameter`: Branch
- `[].values[].value`: Value
- `[].updated_at`: Updated At (datetime)
- `[].updated_by`: Updated By
- `[].updated_by.full_name`: Name
- `[].updated_by.email`: Email (email)

### `set_env_var`

**Set Environment Variable.** Sets the value of one environment variable on a Netlify site for a deploy context (default all), creating the variable if it does not exist. Choosing all contexts replaces any per-context values with this one value; choosing one context changes only that context. Running it again with the same value changes nothing. The value is not returned. Takes effect on the next deploy (use Start Deploy). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. The site to set the variable on. A value the product loads from the provider, such as an id; write the value itself. |
| `key` | string | yes |  | Key. Variable name, e.g. API_URL (letters, digits and underscores). |
| `value` | string | yes |  | Value. |
| `context` | string | no | `"all"` | Deploy Context. Which deploys get this value. All contexts replaces any per-context values. Defaults to all contexts. One of `"all"`, `"production"`, `"deploy-preview"`, `"branch-deploy"`, `"dev"`. |
| `isSecret` | boolean | no | `false` | Secret. Only used when the variable is created: hide its value in the Netlify UI and API. Secret variables are available to builds, functions and runtime only and need a specific deploy context. |

Output fields:

- `key`: Key
- `created`: Created (boolean)
- `context`: Deploy Context
- `scopes`: Scopes
- `is_secret`: Secret (boolean)
- `contexts`: Contexts With a Value

### `set_env_var_by_id`

**Set Environment Variable by Site ID.** Sets the value of one environment variable on a Netlify site for a deploy context (default all), creating the variable if it does not exist. Choosing all contexts replaces any per-context values with this one value; choosing one context changes only that context. Running it again with the same value changes nothing. The value is not returned. Takes effect on the next deploy (use Start Deploy). Get the site ID from List Sites. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. The Netlify site ID (API ID, a UUID) or the site domain such as my-site.netlify.app. Use List Sites to find it. |
| `key` | string | yes |  | Key. Variable name, e.g. API_URL (letters, digits and underscores). |
| `value` | string | yes |  | Value. |
| `context` | string | no | `"all"` | Deploy Context. Which deploys get this value. All contexts replaces any per-context values. Defaults to all contexts. One of `"all"`, `"production"`, `"deploy-preview"`, `"branch-deploy"`, `"dev"`. |
| `isSecret` | boolean | no | `false` | Secret. Only used when the variable is created: hide its value in the Netlify UI and API. Secret variables are available to builds, functions and runtime only and need a specific deploy context. |

Output fields:

- `key`: Key
- `created`: Created (boolean)
- `context`: Deploy Context
- `scopes`: Scopes
- `is_secret`: Secret (boolean)
- `contexts`: Contexts With a Value

### `delete_env_var`

**Delete Environment Variable.** Deletes one environment variable (all its values in every context) from a Netlify site. Cannot be undone. If the key does not exist, returns already_deleted=true instead of failing. Takes effect on the next deploy. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. The site to delete the variable from. A value the product loads from the provider, such as an id; write the value itself. |
| `key` | string | yes |  | Key. The variable name to delete, e.g. API_URL. |

Output fields:

- `key`: Key
- `deleted`: Deleted (boolean)
- `already_deleted`: Already Absent (boolean)

### `delete_env_var_by_id`

**Delete Environment Variable by Site ID.** Deletes one environment variable (all its values in every context) from a Netlify site. Cannot be undone. If the key does not exist, returns already_deleted=true instead of failing. Takes effect on the next deploy. Get the site ID from List Sites. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. The Netlify site ID (API ID, a UUID) or the site domain such as my-site.netlify.app. Use List Sites to find it. |
| `key` | string | yes |  | Key. The variable name to delete, e.g. API_URL. |

Output fields:

- `key`: Key
- `deleted`: Deleted (boolean)
- `already_deleted`: Already Absent (boolean)

### `custom_api_call`

**Custom API Call.** Sends one raw request to the Netlify API (https://api.netlify.com/api/v1) with the connected account. Use only when no dedicated Netlify action covers the endpoint. The effect depends on the method and path, so it is not safe to retry blindly. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | URL. Path under https://api.netlify.com/api/v1, e.g. /sites or /sites/{site_id}/deploys. Full URLs must use that base. |
| `method` | string | yes | `"GET"` | Method. One of `"GET"`, `"POST"`, `"PUT"`, `"PATCH"`, `"DELETE"`. |
| `headers` | object | no |  | Headers. Extra headers. Authorization always comes from the connection. |
| `queryParams` | object | no |  | Query Parameters. |
| `body` | JSON | no |  | Body. JSON body for POST, PUT and PATCH. |
