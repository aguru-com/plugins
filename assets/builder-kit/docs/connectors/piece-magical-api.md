# Magical API

Automate resume parsing, review, scoring, and LinkedIn profile/company data retrieval with Magical API.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-magical-api'
```

Categories: HUMAN_RESOURCES, SALES_AND_CRM, BUSINESS_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: Magical API Key

> Enter your Magical API key from your MagicalAPI dashboard.

## Actions

### `parse_resume`

**Parse Resume.** Parses a publicly accessible resume file (PDF/DOC/DOCX, max 10 MB) at an http(s) URL into structured fields: basic contact info, summary, work experiences, education, certifications, languages and skills. Use to turn an unstructured resume into machine-readable data. Each new parse costs about 150 MagicalAPI credits. Either supply the resume URL to start a job, or pass the Request ID from a prior timed-out run to fetch that result at no new job cost; the call polls up to 60 seconds. Idempotent: re-running with the same URL yields the same data (but spends credits again). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | no |  | Resume URL. Provide the direct link to a publicly accessible resume file (PDF, DOC, or DOCX) |
| `request_id` | string | no |  | Request ID (for retries). If a previous run timed out, paste the Request ID here to get the result. |

Output fields:

- `basic`: Basic Info
- `basic.first_name`: First Name
- `basic.last_name`: Last Name
- `basic.job_title`: Job Title
- `basic.email`: Email (email)
- `basic.phone_number`: Phone Number
- `basic.location`: Location
- `basic.birthday`: Birthday
- `basic.portfolio_website_url`: Portfolio Website (url)
- `basic.linkedin_url`: LinkedIn URL (url)
- `basic.github_url`: GitHub URL (url)
- `basic.university`: University
- `basic.graduation_year`: Graduation Year
- `basic.majors`: Majors
- `summary`: Summary
- `work_experiences`: Work Experiences
- `work_experiences[].title`: Title
- `work_experiences[].company`: Company
- `work_experiences[].location`: Location
- `work_experiences[].summary`: Summary
- `work_experiences[].achievements`: Achievements
- `work_experiences[].start`: Start
- `work_experiences[].start.year`: Year (number)
- `work_experiences[].start.month`: Month (number)
- `work_experiences[].end`: End
- `work_experiences[].end.year`: Year (number)
- `work_experiences[].end.month`: Month (number)
- `work_experiences[].duration`: Duration
- `work_experiences[].duration.years`: Years (number)
- `work_experiences[].duration.months`: Months (number)
- `project_experiences`: Project Experiences
- `project_experiences[].title`: Title
- `project_experiences[].description`: Description
- `educations`: Educations
- `educations[].school`: School
- `educations[].degree`: Degree
- `educations[].field`: Field of Study
- `educations[].start`: Start
- `educations[].start.year`: Year (number)
- `educations[].start.month`: Month (number)
- `educations[].end`: End
- `educations[].end.year`: Year (number)
- `educations[].end.month`: Month (number)
- `certifications`: Certifications
- `certifications[].title`: Title
- `certifications[].provider`: Provider
- `languages`: Languages
- `languages[].name`: Name
- `interests`: Interests
- `interests[].name`: Name
- `skills`: Skills
- `skills[].name`: Name

### `review_resume`

**Review Resume.** Reviews a publicly accessible resume file (PDF/DOC/DOCX) at an http(s) URL against predefined criteria and returns an overall score (0-100), pros and cons with tips per section (contact, experiences, educations, skills, summary, format) and a suggested summary. Use to judge resume quality without a job description; use Score Resume to compare against a specific job. Each new review costs about 250 MagicalAPI credits. Either supply the resume URL, or pass the Request ID from a prior timed-out run to fetch that result; the call polls up to 60 seconds. Idempotent in effect (no data changes), but every new job spends credits. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | no |  | Resume URL. Provide a direct URL to a publicly accessible resume file (PDF, DOC, or DOCX). |
| `request_id` | string | no |  | Request ID (for retries). If a previous run timed out, paste the Request ID here to get the result. |

Output fields:

- `score`: Score (number)
- `result`: Review
- `result.contact`: Contact
- `result.contact.pros`: Pros
- `result.contact.cons`: Cons
- `result.contact.cons[].message`: Message
- `result.contact.cons[].tips`: Tips
- `result.experiences`: Experiences
- `result.experiences.pros`: Pros
- `result.experiences.cons`: Cons
- `result.experiences.cons[].message`: Message
- `result.experiences.cons[].tips`: Tips
- `result.educations`: Educations
- `result.educations.pros`: Pros
- `result.educations.cons`: Cons
- `result.educations.cons[].message`: Message
- `result.educations.cons[].tips`: Tips
- `result.skills`: Skills
- `result.skills.pros`: Pros
- `result.skills.cons`: Cons
- `result.skills.cons[].message`: Message
- `result.skills.cons[].tips`: Tips
- `result.summary`: Summary
- `result.summary.pros`: Pros
- `result.summary.cons`: Cons
- `result.summary.cons[].message`: Message
- `result.summary.cons[].tips`: Tips
- `result.format`: Format
- `result.format.pros`: Pros
- `result.format.cons`: Cons
- `result.format.cons[].message`: Message
- `result.format.cons[].tips`: Tips
- `suggested`: Suggested Content
- `suggested.summary.content`: Summary
- `suggested.contact.content`: Contact
- `suggested.experiences.content`: Experiences
- `suggested.educations.content`: Educations

### `get_profile_data`

**Get Profile Data.** Retrieves public LinkedIn profile data (name, bio, location, experience, education, certifications, languages, skills-related sections) for a profile username: the slug after /in/ in the profile URL, e.g. "williamhgates". A full linkedin.com/in/ URL is also accepted and reduced to its slug; a display name is not. Use to enrich a person record. Each new lookup costs about 150 MagicalAPI credits. Either supply the username, or pass the Request ID from a prior timed-out run to fetch that result; the call polls up to 60 seconds. Idempotent: a read-only lookup (but every new lookup spends credits). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `profile_name` | string | no |  | LinkedIn Profile Username. Provide the username from the LinkedIn profile URL (e.g., 'williamhgates'). |
| `request_id` | string | no |  | Request ID (for retries). If a previous run timed out, paste the Request ID here to get the result. |

Output fields:

- `url`: Profile URL (url)
- `profile`: Username
- `name`: Name
- `headline`: Headline
- `description`: Bio
- `location`: Location
- `followers`: Followers
- `connections`: Connections
- `crawled_at`: Crawled At
- `experience`: Experience
- `experience[].title`: Title
- `experience[].company_name`: Company
- `experience[].company_link`: Company Link (url)
- `experience[].location`: Location
- `experience[].description`: Description
- `experience[].date`: Date
- `experience[].date.start_date`: Start Date
- `experience[].date.end_date`: End Date
- `experience[].date.duration`: Duration
- `experience[].date.duration.years`: Years (number)
- `experience[].date.duration.months`: Months (number)
- `education`: Education
- `education[].university_name`: School
- `education[].university_link`: School Link (url)
- `education[].degree`: Degree
- `education[].major`: Major
- `education[].date`: Date
- `education[].date.start_date`: Start Date
- `education[].date.end_date`: End Date
- `certifications`: Certifications
- `certifications[].title`: Title
- `certifications[].issuer`: Issuer
- `certifications[].issued_date`: Issued Date
- `certifications[].credential`: Credential ID
- `certifications[].course_link`: Course Link (url)
- `languages`: Languages
- `languages[].name`: Name
- `languages[].description`: Proficiency
- `honors_and_awards`: Honors and Awards
- `honors_and_awards[].title`: Title
- `honors_and_awards[].issuer`: Issuer
- `honors_and_awards[].issued_date`: Issued Date

### `get_company_data`

**Get Company Data.** Fetches public LinkedIn company data (name, tagline, about, website, industry, size, headquarters, founded year, followers, locations, funding, recent posts) from any one of: a company name (e.g. "Microsoft"), its LinkedIn username (the slug after /company/, e.g. "microsoft"), or its website URL. Use to enrich a company record. Each new lookup costs about 150 MagicalAPI credits. At least one identifier is required, or pass the Request ID from a prior timed-out run to fetch that result; the call polls up to 60 seconds. Idempotent: a read-only lookup (but every new lookup spends credits). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `company_name` | string | no |  | Company Name. Provide the company's legal name (e.g., 'Microsoft'). |
| `company_username` | string | no |  | Company LinkedIn Username. Provide the username from the company's LinkedIn URL (e.g., 'microsoft'). |
| `company_website` | string | no |  | Company Website. Provide the company's official website URL. |
| `request_id` | string | no |  | Request ID (for retries). If a previous run timed out, paste the Request ID here to get the result. |

Output fields:

- `url`: LinkedIn URL (url)
- `company_name`: LinkedIn Username
- `name`: Name
- `tagline`: Tagline
- `about`: About
- `website`: Website (url)
- `industry`: Industry
- `size`: Company Size
- `employees`: Employees on LinkedIn
- `followers`: Followers
- `headquarters`: Headquarters
- `organizationType`: Organization Type
- `foundedOn`: Founded
- `specialties`: Specialties
- `logo_url`: Logo (image)
- `cover_image_url`: Cover Image (image)
- `crawled_at`: Crawled At
- `funding`: Funding
- `funding.last_round`: Last Round
- `funding.last_round.date`: Date
- `funding.last_round.type`: Type
- `funding.last_round.raised_amount`: Raised Amount
- `funding.rounds_count`: Rounds Count (number)
- `funding.crunchbase_url`: Crunchbase URL (url)
- `posts`: Recent Posts
- `posts[].text`: Text
- `posts[].post_url`: Post URL (url)
- `posts[].time`: Posted
- `posts[].likes_count`: Likes (number)
- `posts[].comments_count`: Comments (number)

### `score_resume`

**Score Resume.** Scores how well a publicly accessible resume file (PDF/DOC/DOCX) at an http(s) URL matches a job description: overall score 0-100 (-1 if the resume is empty), summary, strengths, improvements, and job, skill and education match details. Use to rank or screen candidates for a specific role. Both the resume URL and the job description text are required to start a job; each new job costs about 250 MagicalAPI credits. Alternatively pass the Request ID from a prior timed-out run to fetch that result; the call polls up to 60 seconds. Idempotent in effect (no data changes), but every new job spends credits. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | no |  | Resume URL. Provide a direct URL to a publicly accessible resume file (PDF, DOC, or DOCX). |
| `job_description` | string | no |  | Job Description. Provide the job description to score the resume against. |
| `request_id` | string | no |  | Request ID (for retries). If a previous run timed out, paste the Request ID here to get the result. |

Output fields:

- `score`: Score (number)
- `summary`: Summary
- `strengths`: Strengths
- `strengths[].text`: Text
- `strengths[].category`: Category
- `improvements`: Improvements
- `improvements[].text`: Text
- `improvements[].category`: Category
- `job_match`: Job Match
- `job_match.score`: Score (number)
- `job_match.summary`: Summary
- `job_match.pros`: Pros
- `job_match.pros[].type`: Type
- `job_match.pros[].message`: Message
- `job_match.cons`: Cons
- `job_match.cons[].type`: Type
- `job_match.cons[].message`: Message
- `job_match.warns`: Warnings
- `job_match.warns[].type`: Type
- `job_match.warns[].message`: Message
- `skill_match`: Skill Match
- `skill_match.score`: Score (number)
- `skill_match.summary`: Summary
- `skill_match.skills.all_skills`: All Job Skills
- `skill_match.match_result`: Match Result
- `skill_match.match_result.strong_match`: Strong Match
- `skill_match.match_result.partial_match`: Partial Match
- `skill_match.match_result.miss_match`: Missing
- `education_match`: Education Match
- `education_match.score`: Score (number)
- `education_match.summary`: Summary
- `education_match.pros`: Pros
- `education_match.pros[].type`: Type
- `education_match.pros[].message`: Message
- `education_match.cons`: Cons
- `education_match.cons[].type`: Type
- `education_match.cons[].message`: Message
- `education_match.warns`: Warnings
- `education_match.warns[].type`: Type
- `education_match.warns[].message`: Message
- `more_information`: More Information
- `more_information.region`: Region
- `more_information.overqualification_status`: Overqualified (boolean)
- `more_information.qualification_reason`: Qualification Reason

### `get_job_result`

**Get Job Result.** Checks a MagicalAPI job once (no waiting) by its Request ID and returns status "ready" with the result in data, or status "processing". Use it after Parse Resume, Review Resume, Score Resume, Get Profile Data or Get Company Data timed out and reported a Request ID; pick the same service that created the job, since a Request ID only works with its own service (a mismatch returns 404). A finished result can be fetched only once: after it is returned (here or by the action that started the job) the Request ID returns 404. Checking costs no credits and does not start a new job. Not idempotent: once a result is returned, the same Request ID gives 404. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `service` | string | yes |  | Service. The service that created the job. One of `"resume_parser"`, `"resume_review"`, `"resume_score"`, `"profile_data"`, `"company_data"`. |
| `request_id` | string | yes |  | Request ID. The Request ID returned when the job was started. |

Output fields:

- `status`: Status
- `request_id`: Request ID
- `data`: Result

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
