# Workable

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-workable'
```

Categories: HUMAN_RESOURCES. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Access Token

> 1. In Workable, click your profile icon in the upper right and open **Settings → Integrations**.
> 2. In the **API Access Tokens** section, click **Generate new token**.
> 3. Select these scopes:
> - r_jobs
> - r_candidates
> - w_candidates
> - w_comments (optional, for Add Comment)
> 4. Click **Generate token** and paste it here. Workable shows the token only once.
>
> If the token can see several Workable accounts, steps use the first one unless you fill **Account Subdomain**.

## Actions

### `getCandidate`

**Get Candidate.** Fetch one Workable candidate by candidate ID, with contact details, stage, job, tags, skills, experience and education. Use before updating, moving or rating a known candidate. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `id` | string | yes |  | Candidate ID. The Workable candidate ID, for example "ce4da98". Find it with List Candidates or in the candidate URL. |

Output fields:

- `id`: Candidate ID
- `name`: Name
- `firstname`: First Name
- `lastname`: Last Name
- `headline`: Headline
- `email`: Email (email)
- `phone`: Phone
- `stage`: Stage
- `stage_kind`: Stage Kind
- `disqualified`: Disqualified (boolean)
- `disqualification_reason`: Disqualification Reason
- `sourced`: Sourced (boolean)
- `domain`: Source Domain
- `profile_url`: Profile URL (url)
- `job`: Job
- `job.shortcode`: Job Shortcode
- `job.title`: Job Title
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `address`: Address
- `summary`: Summary
- `cover_letter`: Cover Letter
- `resume_url`: Resume URL (url)
- `image_url`: Image URL (image)
- `outbound_mailbox`: Outbound Mailbox (email)
- `tags`: Tags
- `skills`: Skills
- `skills[].name`: Skill
- `social_profiles`: Social Profiles
- `social_profiles[].type`: Type
- `social_profiles[].url`: URL (url)
- `experience_entries`: Experience
- `experience_entries[].title`: Title
- `experience_entries[].company`: Company
- `experience_entries[].start_date`: Start Date (date)
- `experience_entries[].end_date`: End Date (date)
- `experience_entries[].current`: Current (boolean)
- `education_entries`: Education
- `education_entries[].school`: School
- `education_entries[].degree`: Degree
- `education_entries[].field_of_study`: Field of Study
- `education_entries[].start_date`: Start Date (date)
- `education_entries[].end_date`: End Date (date)

### `getMembers`

**Get Members.** List Workable account members (hiring team users) with ID, name, email and role. Filter by role, job shortcode, email or exact name. Returns one page; when hasMore is true pass nextCursor as Cursor. Use to find the acting member ID that moving, rating, commenting and disqualifying need. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `role` | string | no |  | Role. One of `"admin"`, `"simple"`, `"reviewer"`. |
| `shortcode` | string | no |  | Job Shortcode. Only members of this job. |
| `email` | string | no |  | Email. Only the member with this email. |
| `name` | string | no |  | Name. Only members with this exact name. |
| `limit` | number | no |  | Limit. Members per page, 1 to 100. Default 50. |
| `cursor` | string | no |  | Cursor. nextCursor from a previous run, to get the next page. |

Output fields:

- `members`: Members
- `members[].id`: Member ID
- `members[].name`: Name
- `members[].headline`: Headline
- `members[].email`: Email (email)
- `members[].role`: Role
- `members[].active`: Active (boolean)
- `count`: Items Returned (number)
- `nextCursor`: Next Cursor
- `hasMore`: Has More (boolean)

### `getJob`

**Get Job.** Fetch one Workable job by its shortcode, with title, state, department, location and URLs; turn on Include Description for the description, requirements and benefits. Find shortcodes with List Jobs. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `shortcode` | string | yes |  | Job Shortcode. Shortcode of the job, for example "GROOV005". Find it with List Jobs. |
| `include_description` | boolean | no | `false` | Include Description. Also return the description, requirements and benefits. |

Output fields:

- `id`: Job ID
- `shortcode`: Shortcode
- `title`: Title
- `full_title`: Full Title
- `code`: Job Code
- `state`: State
- `department`: Department
- `url`: Job URL (url)
- `application_url`: Application URL (url)
- `shortlink`: Short Link (url)
- `location`: Location
- `location.location_str`: Location
- `location.country`: Country
- `location.country_code`: Country Code
- `location.region`: Region
- `location.city`: City
- `location.zip_code`: ZIP Code
- `location.telecommuting`: Remote (boolean)
- `created_at`: Created At (datetime)
- `description`: Description (html)
- `requirements`: Requirements (html)
- `benefits`: Benefits (html)
- `employment_type`: Employment Type
- `industry`: Industry
- `function`: Function
- `experience`: Experience
- `education`: Education
- `keywords`: Keywords

### `getStages`

**Get Stages.** List Workable recruitment pipeline stages with slug, name and kind. Give a job shortcode for that job's pipeline, or leave it empty for the account-wide stages. Use to find valid stage slugs before moving or creating a candidate. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `shortcode` | string | no |  | Job Shortcode. Shortcode of the job. Empty lists the account-wide stages. |

Output fields:

- `stages`: Stages
- `stages[].slug`: Stage Slug
- `stages[].name`: Name
- `stages[].kind`: Kind
- `stages[].position`: Position (number)
- `count`: Items Returned (number)

### `moveCandidate`

**Move Candidate.** Move a Workable candidate to a pipeline stage picked from dropdowns, recorded as the chosen hiring-team member. Running it again with the same stage leaves the candidate in that stage. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `id` | string | yes |  | Candidate ID. The Workable candidate ID, for example "ce4da98". |
| `job` | string | no |  | Job. The candidate's job, used only to list its stages. A value the product loads from the provider, such as an id; write the value itself. |
| `target_stage` | string | yes |  | Stage. Stage to move the candidate to. A value the product loads from the provider, such as an id; write the value itself. |
| `member_id` | string | yes |  | Acting Member. The hiring-team member the move is recorded for. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `candidate_id`: Candidate ID
- `target_stage`: Target Stage

### `move_candidate_ai`

**Move Candidate (by IDs).** Move a Workable candidate to another stage of their job pipeline. Needs the candidate ID, the acting member ID (from Get Members) and the target stage slug (from Get Stages for the candidate's job, for example "phone-screen"). Running it again with the same stage leaves the candidate there. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `id` | string | yes |  | Candidate ID. The Workable candidate ID, for example "ce4da98". Find it with List Candidates or in the candidate URL. |
| `member_id` | string | yes |  | Acting Member ID. ID of the member the move is recorded for. Find it with Get Members. |
| `target_stage` | string | yes |  | Target Stage Slug. Slug of the stage, for example "phone-screen". Find it with Get Stages. |

Output fields:

- `success`: Success (boolean)
- `candidate_id`: Candidate ID
- `target_stage`: Target Stage

### `rateCandidate`

**Rate Candidate.** Add a rating with a comment to a Workable candidate on behalf of a hiring-team member. Scale thumbs takes grade 0-2, stars 0-4, numbers 0-9 (whole numbers); out-of-range grades are refused before calling Workable. Find the member ID with Get Members. Each member can rate a candidate once; a second rating by the same member is refused. Talent-pool candidates (no job) cannot be rated. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `id` | string | yes |  | Candidate ID. The Workable candidate ID, for example "ce4da98". Find it with List Candidates or in the candidate URL. |
| `member_id` | string | yes |  | Acting Member ID. ID of the member adding the rating. Find it with Get Members. |
| `comment` | string | yes |  | Comment. Comment about the rating. |
| `scale` | string | yes |  | Rating Scale. One of `"thumbs"`, `"stars"`, `"numbers"`. |
| `grade` | number | yes |  | Grade. Thumbs: 0-2, Stars: 0-4, Numbers: 0-9. |

Output fields:

- `success`: Success (boolean)
- `candidate_id`: Candidate ID
- `scale`: Scale
- `grade`: Grade (number)

### `list_candidates`

**List Candidates.** Search Workable candidates. Filter by exact email, job shortcode, stage slug (needs a job shortcode), created after or updated after a date. Returns one page of up to 100 candidates; when hasMore is true pass nextCursor as Cursor for the next page. Use to find a candidate ID. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `email` | string | no |  | Email. Only candidates with this email. |
| `shortcode` | string | no |  | Job Shortcode. Only candidates of this job. |
| `stage` | string | no |  | Stage Slug. Only candidates in this stage. Needs Job Shortcode. |
| `created_after` | ISO date-time string | no |  | Created After. |
| `updated_after` | ISO date-time string | no |  | Updated After. |
| `limit` | number | no |  | Limit. Candidates per page, 1 to 100. Default 50. |
| `cursor` | string | no |  | Cursor. nextCursor from a previous run, to get the next page. |

Output fields:

- `candidates`: Candidates
- `candidates[].id`: Candidate ID
- `candidates[].name`: Name
- `candidates[].firstname`: First Name
- `candidates[].lastname`: Last Name
- `candidates[].headline`: Headline
- `candidates[].email`: Email (email)
- `candidates[].phone`: Phone
- `candidates[].stage`: Stage
- `candidates[].stage_kind`: Stage Kind
- `candidates[].disqualified`: Disqualified (boolean)
- `candidates[].disqualification_reason`: Disqualification Reason
- `candidates[].sourced`: Sourced (boolean)
- `candidates[].domain`: Source Domain
- `candidates[].profile_url`: Profile URL (url)
- `candidates[].job`: Job
- `candidates[].job.shortcode`: Job Shortcode
- `candidates[].job.title`: Job Title
- `candidates[].created_at`: Created At (datetime)
- `candidates[].updated_at`: Updated At (datetime)
- `count`: Items Returned (number)
- `nextCursor`: Next Cursor
- `hasMore`: Has More (boolean)

### `list_jobs`

**List Jobs.** List Workable jobs with shortcode, title, state, department and location. Filter by state (draft, published, archived, closed), created after or updated after a date. Returns one page of up to 100 jobs; when hasMore is true pass nextCursor as Cursor. Use to find a job shortcode. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `state` | string | no |  | State. One of `"draft"`, `"published"`, `"archived"`, `"closed"`. |
| `created_after` | ISO date-time string | no |  | Created After. |
| `updated_after` | ISO date-time string | no |  | Updated After. |
| `limit` | number | no |  | Limit. Jobs per page, 1 to 100. Default 50. |
| `cursor` | string | no |  | Cursor. nextCursor from a previous run, to get the next page. |

Output fields:

- `jobs`: Jobs
- `jobs[].id`: Job ID
- `jobs[].shortcode`: Shortcode
- `jobs[].title`: Title
- `jobs[].full_title`: Full Title
- `jobs[].code`: Job Code
- `jobs[].state`: State
- `jobs[].department`: Department
- `jobs[].url`: Job URL (url)
- `jobs[].application_url`: Application URL (url)
- `jobs[].shortlink`: Short Link (url)
- `jobs[].location`: Location
- `jobs[].location.location_str`: Location
- `jobs[].location.country`: Country
- `jobs[].location.country_code`: Country Code
- `jobs[].location.region`: Region
- `jobs[].location.city`: City
- `jobs[].location.zip_code`: ZIP Code
- `jobs[].location.telecommuting`: Remote (boolean)
- `jobs[].created_at`: Created At (datetime)
- `count`: Items Returned (number)
- `nextCursor`: Next Cursor
- `hasMore`: Has More (boolean)

### `create_candidate`

**Create Candidate.** Create a Workable candidate in a job and stage picked from dropdowns, or in the talent pool when no job is picked. Sourced by default, so no email is sent. A second run with the same email on the same job fails with a duplicate error instead of creating a copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `job` | string | no |  | Job. Job to add the candidate to. Empty adds them to the talent pool. A value the product loads from the provider, such as an id; write the value itself. |
| `stage` | string | no |  | Stage. Stage to add the candidate in. Empty uses the first stage. A value the product loads from the provider, such as an id; write the value itself. |
| `firstname` | string | yes |  | First Name. |
| `lastname` | string | yes |  | Last Name. |
| `email` | string | yes |  | Email. Workable requires an email and refuses a second candidate with the same email on one job. |
| `headline` | string | no |  | Headline. |
| `summary` | string | no |  | Summary. |
| `phone` | string | no |  | Phone. |
| `address` | string | no |  | Address. |
| `cover_letter` | string | no |  | Cover Letter. |
| `resume_url` | string | no |  | Resume URL. Public URL of the resume file. Workable downloads it. |
| `skills` | array | no |  | Skills. |
| `tags` | array | no |  | Tags. |
| `sourced` | boolean | no | `true` | Sourced. On (default): the candidate is added as sourced and gets no email. Off: added as an applicant, and Workable sends the thank-you email. |

Output fields:

- `id`: Candidate ID
- `name`: Name
- `firstname`: First Name
- `lastname`: Last Name
- `headline`: Headline
- `email`: Email (email)
- `phone`: Phone
- `stage`: Stage
- `stage_kind`: Stage Kind
- `disqualified`: Disqualified (boolean)
- `disqualification_reason`: Disqualification Reason
- `sourced`: Sourced (boolean)
- `domain`: Source Domain
- `profile_url`: Profile URL (url)
- `job`: Job
- `job.shortcode`: Job Shortcode
- `job.title`: Job Title
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `address`: Address
- `summary`: Summary
- `cover_letter`: Cover Letter
- `resume_url`: Resume URL (url)
- `image_url`: Image URL (image)
- `outbound_mailbox`: Outbound Mailbox (email)
- `tags`: Tags
- `skills`: Skills
- `skills[].name`: Skill
- `social_profiles`: Social Profiles
- `social_profiles[].type`: Type
- `social_profiles[].url`: URL (url)
- `experience_entries`: Experience
- `experience_entries[].title`: Title
- `experience_entries[].company`: Company
- `experience_entries[].start_date`: Start Date (date)
- `experience_entries[].end_date`: End Date (date)
- `experience_entries[].current`: Current (boolean)
- `education_entries`: Education
- `education_entries[].school`: School
- `education_entries[].degree`: Degree
- `education_entries[].field_of_study`: Field of Study
- `education_entries[].start_date`: Start Date (date)
- `education_entries[].end_date`: End Date (date)
- `talent_pool`: Added to Talent Pool (boolean)

### `create_candidate_ai`

**Create Candidate (by IDs).** Create a Workable candidate. Give a job shortcode (from List Jobs) to add them to that job, optionally with a stage slug (from Get Stages); leave the shortcode empty to add them to the talent pool. First name, last name and email are required. Sourced is on by default so Workable sends no email. If the email already exists on that job Workable refuses it; then find the candidate with List Candidates instead of retrying. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `job_shortcode` | string | no |  | Job Shortcode. Shortcode of the job. Empty adds the candidate to the talent pool. |
| `stage` | string | no |  | Stage Slug. Stage slug from Get Stages, for example "applied". Empty uses the first stage. Ignored for the talent pool. |
| `firstname` | string | yes |  | First Name. |
| `lastname` | string | yes |  | Last Name. |
| `email` | string | yes |  | Email. Workable requires an email and refuses a second candidate with the same email on one job. |
| `headline` | string | no |  | Headline. |
| `summary` | string | no |  | Summary. |
| `phone` | string | no |  | Phone. |
| `address` | string | no |  | Address. |
| `cover_letter` | string | no |  | Cover Letter. |
| `resume_url` | string | no |  | Resume URL. Public URL of the resume file. Workable downloads it. |
| `skills` | array | no |  | Skills. |
| `tags` | array | no |  | Tags. |
| `sourced` | boolean | no | `true` | Sourced. On (default): the candidate is added as sourced and gets no email. Off: added as an applicant, and Workable sends the thank-you email. |

Output fields:

- `id`: Candidate ID
- `name`: Name
- `firstname`: First Name
- `lastname`: Last Name
- `headline`: Headline
- `email`: Email (email)
- `phone`: Phone
- `stage`: Stage
- `stage_kind`: Stage Kind
- `disqualified`: Disqualified (boolean)
- `disqualification_reason`: Disqualification Reason
- `sourced`: Sourced (boolean)
- `domain`: Source Domain
- `profile_url`: Profile URL (url)
- `job`: Job
- `job.shortcode`: Job Shortcode
- `job.title`: Job Title
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `address`: Address
- `summary`: Summary
- `cover_letter`: Cover Letter
- `resume_url`: Resume URL (url)
- `image_url`: Image URL (image)
- `outbound_mailbox`: Outbound Mailbox (email)
- `tags`: Tags
- `skills`: Skills
- `skills[].name`: Skill
- `social_profiles`: Social Profiles
- `social_profiles[].type`: Type
- `social_profiles[].url`: URL (url)
- `experience_entries`: Experience
- `experience_entries[].title`: Title
- `experience_entries[].company`: Company
- `experience_entries[].start_date`: Start Date (date)
- `experience_entries[].end_date`: End Date (date)
- `experience_entries[].current`: Current (boolean)
- `education_entries`: Education
- `education_entries[].school`: School
- `education_entries[].degree`: Degree
- `education_entries[].field_of_study`: Field of Study
- `education_entries[].start_date`: Start Date (date)
- `education_entries[].end_date`: End Date (date)
- `talent_pool`: Added to Talent Pool (boolean)

### `update_candidate`

**Update Candidate.** Update fields on an existing Workable candidate by candidate ID. Only the fields you give are changed; use Clear Fields to blank headline, summary, phone, address or cover letter. Skills replace the whole skill list when given. Use Add Candidate Tags for tags and Move Candidate for stages. Running it twice with the same values gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `id` | string | yes |  | Candidate ID. The Workable candidate ID, for example "ce4da98". Find it with List Candidates or in the candidate URL. |
| `firstname` | string | no |  | First Name. |
| `lastname` | string | no |  | Last Name. |
| `email` | string | no |  | Email. |
| `headline` | string | no |  | Headline. |
| `summary` | string | no |  | Summary. |
| `phone` | string | no |  | Phone. |
| `address` | string | no |  | Address. |
| `cover_letter` | string | no |  | Cover Letter. |
| `skills` | array | no |  | Skills. Replaces all current skills when given. Leave empty to keep them. |
| `clear_fields` | array | no |  | Clear Fields. Fields to blank out on the candidate. One of `"headline"`, `"summary"`, `"phone"`, `"address"`, `"cover_letter"`. |

Output fields:

- `id`: Candidate ID
- `name`: Name
- `firstname`: First Name
- `lastname`: Last Name
- `headline`: Headline
- `email`: Email (email)
- `phone`: Phone
- `stage`: Stage
- `stage_kind`: Stage Kind
- `disqualified`: Disqualified (boolean)
- `disqualification_reason`: Disqualification Reason
- `sourced`: Sourced (boolean)
- `domain`: Source Domain
- `profile_url`: Profile URL (url)
- `job`: Job
- `job.shortcode`: Job Shortcode
- `job.title`: Job Title
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `address`: Address
- `summary`: Summary
- `cover_letter`: Cover Letter
- `resume_url`: Resume URL (url)
- `image_url`: Image URL (image)
- `outbound_mailbox`: Outbound Mailbox (email)
- `tags`: Tags
- `skills`: Skills
- `skills[].name`: Skill
- `social_profiles`: Social Profiles
- `social_profiles[].type`: Type
- `social_profiles[].url`: URL (url)
- `experience_entries`: Experience
- `experience_entries[].title`: Title
- `experience_entries[].company`: Company
- `experience_entries[].start_date`: Start Date (date)
- `experience_entries[].end_date`: End Date (date)
- `experience_entries[].current`: Current (boolean)
- `education_entries`: Education
- `education_entries[].school`: School
- `education_entries[].degree`: Degree
- `education_entries[].field_of_study`: Field of Study
- `education_entries[].start_date`: Start Date (date)
- `education_entries[].end_date`: End Date (date)

### `add_comment`

**Add Comment.** Add a comment to a Workable candidate's timeline on behalf of a hiring-team member (member ID from Get Members). Visibility limits which roles can see it; empty means everyone on the hiring team. Not idempotent: each call adds another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `id` | string | yes |  | Candidate ID. The Workable candidate ID, for example "ce4da98". Find it with List Candidates or in the candidate URL. |
| `member_id` | string | yes |  | Acting Member ID. ID of the member writing the comment. Find it with Get Members. |
| `body` | string | yes |  | Comment. |
| `policy` | array | no |  | Visible To. Roles that can see the comment. Empty: everyone on the hiring team. One of `"simple"`, `"reviewer"`. |

Output fields:

- `success`: Success (boolean)
- `candidate_id`: Candidate ID

### `disqualify_candidate`

**Disqualify Candidate.** Disqualify a Workable candidate on behalf of a hiring-team member. Optional reason ID (from List Disqualification Reasons), a note of up to 256 characters, and whether the candidate withdrew. Undo with Revert Disqualification. Running it again on a disqualified candidate keeps them disqualified. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `id` | string | yes |  | Candidate ID. The Workable candidate ID, for example "ce4da98". Find it with List Candidates or in the candidate URL. |
| `member_id` | string | yes |  | Acting Member ID. ID of the member disqualifying the candidate. Find it with Get Members. |
| `disqualify_reason_id` | string | no |  | Reason ID. Find it with List Disqualification Reasons. |
| `disqualify_note` | string | no |  | Note. Up to 256 characters. |
| `withdrew` | boolean | no | `false` | Candidate Withdrew. |

Output fields:

- `success`: Success (boolean)
- `candidate_id`: Candidate ID
- `disqualified`: Disqualified (boolean)

### `revert_disqualification`

**Revert Disqualification.** Undo the disqualification of a Workable candidate on behalf of a hiring-team member (member ID from Get Members). The candidate returns to the stage they were in. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `id` | string | yes |  | Candidate ID. The Workable candidate ID, for example "ce4da98". Find it with List Candidates or in the candidate URL. |
| `member_id` | string | yes |  | Acting Member ID. ID of the member reverting the disqualification. Find it with Get Members. |

Output fields:

- `success`: Success (boolean)
- `candidate_id`: Candidate ID
- `disqualified`: Disqualified (boolean)

### `add_candidate_tags`

**Add Candidate Tags.** Add one or more tags to a Workable candidate. Reads the candidate's current tags and saves the union, so existing tags stay and a second run changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `id` | string | yes |  | Candidate ID. The Workable candidate ID, for example "ce4da98". Find it with List Candidates or in the candidate URL. |
| `tags` | array | yes |  | Tags. |

Output fields:

- `candidate_id`: Candidate ID
- `tags`: Tags
- `added`: Tags Added

### `list_disqualification_reasons`

**List Disqualification Reasons.** List the disqualification reasons of the Workable account with ID and name. Use the ID as Reason ID in Disqualify Candidate. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |

Output fields:

- `reasons`: Disqualification Reasons
- `reasons[].id`: Reason ID
- `reasons[].description`: Reason
- `reasons[].candidate_withdrew`: Candidate Withdrew (boolean)
- `reasons[].position`: Position (number)
- `count`: Items Returned (number)

### `list_recruiters`

**List Recruiters.** List the external recruiters (agencies) of the Workable account, or of one job when a job shortcode is given, with ID, name and email. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `shortcode` | string | no |  | Job Shortcode. Only recruiters of this job. |

Output fields:

- `recruiters`: Recruiters
- `recruiters[].id`: Recruiter ID
- `recruiters[].name`: Name
- `recruiters[].email`: Email (email)
- `count`: Items Returned (number)

### `list_job_questions`

**List Job Questions.** List the application form questions of one Workable job (by shortcode) with key, text, type, whether required and the choices. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `shortcode` | string | yes |  | Job Shortcode. |

Output fields:

- `questions`: Questions
- `questions[].key`: Question Key
- `questions[].body`: Question
- `questions[].type`: Type
- `questions[].required`: Required (boolean)
- `questions[].choices`: Choices
- `questions[].choices[].id`: Choice ID
- `questions[].choices[].body`: Choice
- `count`: Items Returned (number)

### `get_candidate_activities`

**Get Candidate Activities.** Get the activity timeline of one Workable candidate by candidate ID: comments, stage moves, ratings, disqualifications, each with member and time. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `id` | string | yes |  | Candidate ID. The Workable candidate ID, for example "ce4da98". Find it with List Candidates or in the candidate URL. |

Output fields:

- `activities`: Activities
- `activities[].id`: Activity ID
- `activities[].action`: Action
- `activities[].stage_name`: Stage
- `activities[].target_stage`: Target Stage
- `activities[].target_stage.slug`: Stage Slug
- `activities[].target_stage.name`: Stage Name
- `activities[].body`: Body
- `activities[].member`: Member
- `activities[].member.id`: Member ID
- `activities[].member.name`: Name
- `activities[].created_at`: Created At (datetime)
- `count`: Items Returned (number)

### `copy_candidate_to_job`

**Copy Candidate to Job.** Copy a Workable candidate into another job (target job shortcode from List Jobs), optionally into a stage slug, on behalf of a hiring-team member. The original candidate is unchanged. Workable refuses a second copy into the same job. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
| `id` | string | yes |  | Candidate ID. The Workable candidate ID, for example "ce4da98". Find it with List Candidates or in the candidate URL. |
| `member_id` | string | yes |  | Acting Member ID. ID of the member making the copy. Find it with Get Members. |
| `target_job_shortcode` | string | yes |  | Target Job Shortcode. |
| `target_stage` | string | no |  | Target Stage Slug. Stage in the target job. Empty uses the first stage. |

Output fields:

- `source_candidate_id`: Source Candidate ID
- `target_job_shortcode`: Target Job Shortcode
- `candidate`: Copied Candidate
- `candidate.id`: New Candidate ID
- `candidate.url`: API URL (url)

### `list_accounts`

**List Accounts.** List the Workable accounts the connected token can access, with name and subdomain. Steps use the first account unless Account Subdomain is filled, so call this when the token may cover several accounts. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `accounts`: Accounts
- `accounts[].id`: Account ID
- `accounts[].name`: Name
- `accounts[].subdomain`: Subdomain
- `accounts[].description`: Description
- `accounts[].website_url`: Website URL (url)
- `count`: Items Returned (number)

### `custom_api_call`

**Custom API Call.** Send a raw request to any Workable SPI v3 endpoint (relative path such as "jobs" or "candidates/{id}") on the selected account. The method can be DELETE. Returns the raw response. Needs authentication.

Kind: destructive, not safe to repeat.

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
| `account_subdomain` | string | no |  | Account Subdomain. Only needed when your token can see several Workable accounts. Enter the subdomain, for example "acme" for acme.workable.com. Empty uses the first account. |
