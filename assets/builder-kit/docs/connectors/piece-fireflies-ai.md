# Fireflies.ai

Meeting assistant that automatically records, transcribes, and analyzes conversations

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-fireflies-ai'
```

Categories: PRODUCTIVITY. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To use Fireflies.ai, you need an API key:
> 1. Log in to your account at https://app.fireflies.ai.
> 2. Open **Integrations** and click **Fireflies API**.
> 3. Copy your API key and paste it here.

## Actions

### `find-meeting-by-id`

**Find Meeting by ID.** Fetches one Fireflies meeting with its summary, speakers, attendees and media URLs by its exact meeting ID. Fails when the meeting does not exist or the API key cannot see it. Read-only and safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meetingId` | string | yes |  | Meeting ID. Map it from an earlier step, such as Search Meetings. |

Output fields:

- `id`: Meeting ID
- `title`: Title
- `dateString`: Date (datetime)
- `date`: Date (Epoch ms)
- `duration`: Duration (Minutes) (number)
- `privacy`: Privacy
- `organizer_email`: Organizer Email (email)
- `host_email`: Host Email (email)
- `transcript_url`: Transcript URL (url)
- `audio_url`: Audio URL (url)
- `video_url`: Video URL (url)
- `meeting_link`: Meeting Link (url)
- `calendar_id`: Calendar Event ID
- `cal_id`: Calendar ID
- `calendar_type`: Calendar Type
- `participants`: Participants
- `fireflies_users`: Fireflies Users
- `speakers`: Speakers
- `speakers[].id`: Speaker ID
- `speakers[].name`: Name
- `meeting_attendees`: Meeting Attendees
- `meeting_attendees[].displayName`: Display Name
- `meeting_attendees[].email`: Email (email)
- `meeting_attendees[].phoneNumber`: Phone Number
- `meeting_attendees[].name`: Name
- `meeting_attendees[].location`: Location
- `user`: Owner
- `user.user_id`: User ID
- `user.email`: Email (email)
- `user.name`: Name
- `user.num_transcripts`: Number of Transcripts (number)
- `user.recent_meeting`: Recent Meeting ID
- `user.minutes_consumed`: Minutes Consumed (number)
- `user.is_admin`: Is Admin (boolean)
- `user.integrations`: Integrations
- `summary`: Summary
- `summary.keywords`: Keywords
- `summary.action_items`: Action Items
- `summary.outline`: Outline
- `summary.shorthand_bullet`: Shorthand Bullets
- `summary.overview`: Overview
- `summary.bullet_gist`: Bullet Gist
- `summary.gist`: Gist
- `summary.short_summary`: Short Summary
- `summary.short_overview`: Short Overview
- `summary.meeting_type`: Meeting Type
- `summary.topics_discussed`: Topics Discussed
- `summary.transcript_chapters`: Transcript Chapters
- `meeting_info`: Meeting Info
- `meeting_info.fred_joined`: Fred Joined (boolean)
- `meeting_info.silent_meeting`: Silent Meeting (boolean)
- `meeting_info.summary_status`: Summary Status

### `find_recent_meeting`

**Find Recent Meeting.** Returns the meeting most recently added to Fireflies for the API key owner (the newest transcription, which can differ from the latest meeting date), with its summary, speakers and attendees. Returns found:false when the account has no meetings. Read-only and safe to retry. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `found`: Found (boolean)
- `meeting`: Meeting
- `meeting.id`: Meeting ID
- `meeting.title`: Title
- `meeting.dateString`: Date (datetime)
- `meeting.date`: Date (Epoch ms)
- `meeting.duration`: Duration (Minutes) (number)
- `meeting.privacy`: Privacy
- `meeting.organizer_email`: Organizer Email (email)
- `meeting.host_email`: Host Email (email)
- `meeting.transcript_url`: Transcript URL (url)
- `meeting.audio_url`: Audio URL (url)
- `meeting.video_url`: Video URL (url)
- `meeting.meeting_link`: Meeting Link (url)
- `meeting.calendar_id`: Calendar Event ID
- `meeting.cal_id`: Calendar ID
- `meeting.calendar_type`: Calendar Type
- `meeting.participants`: Participants
- `meeting.fireflies_users`: Fireflies Users
- `meeting.speakers`: Speakers
- `meeting.speakers[].id`: Speaker ID
- `meeting.speakers[].name`: Name
- `meeting.meeting_attendees`: Meeting Attendees
- `meeting.meeting_attendees[].displayName`: Display Name
- `meeting.meeting_attendees[].email`: Email (email)
- `meeting.meeting_attendees[].phoneNumber`: Phone Number
- `meeting.meeting_attendees[].name`: Name
- `meeting.meeting_attendees[].location`: Location
- `meeting.user`: Owner
- `meeting.user.user_id`: User ID
- `meeting.user.email`: Email (email)
- `meeting.user.name`: Name
- `meeting.user.num_transcripts`: Number of Transcripts (number)
- `meeting.user.recent_meeting`: Recent Meeting ID
- `meeting.user.minutes_consumed`: Minutes Consumed (number)
- `meeting.user.is_admin`: Is Admin (boolean)
- `meeting.user.integrations`: Integrations
- `meeting.summary`: Summary
- `meeting.summary.keywords`: Keywords
- `meeting.summary.action_items`: Action Items
- `meeting.summary.outline`: Outline
- `meeting.summary.shorthand_bullet`: Shorthand Bullets
- `meeting.summary.overview`: Overview
- `meeting.summary.bullet_gist`: Bullet Gist
- `meeting.summary.gist`: Gist
- `meeting.summary.short_summary`: Short Summary
- `meeting.summary.short_overview`: Short Overview
- `meeting.summary.meeting_type`: Meeting Type
- `meeting.summary.topics_discussed`: Topics Discussed
- `meeting.summary.transcript_chapters`: Transcript Chapters
- `meeting.meeting_info`: Meeting Info
- `meeting.meeting_info.fred_joined`: Fred Joined (boolean)
- `meeting.meeting_info.silent_meeting`: Silent Meeting (boolean)
- `meeting.meeting_info.summary_status`: Summary Status

### `find_meeting_by_query`

**Search Meetings.** Searches Fireflies meetings by title, host email, participant email and/or the 24 hours from a given date-time and returns every match with full details, up to 1,000 meetings. Fails when more than that match. Read-only and safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | no |  | Meeting Title. Finds meetings whose title contains this text. |
| `hostEmail` | string | no |  | Host Email. |
| `participantEmail` | string | no |  | Participant Email. Meetings with this attendee. Can't be combined with Host Email. |
| `date` | ISO date-time string | no |  | Date. Finds meetings in the 24 hours starting at this date and time. Pick the date in the date picker to get that day in your time zone. |

Output fields:

- `found`: Found (boolean)
- `meetings`: Meetings
- `meetings[].id`: Meeting ID
- `meetings[].title`: Title
- `meetings[].dateString`: Date (datetime)
- `meetings[].date`: Date (Epoch ms)
- `meetings[].duration`: Duration (Minutes) (number)
- `meetings[].privacy`: Privacy
- `meetings[].organizer_email`: Organizer Email (email)
- `meetings[].host_email`: Host Email (email)
- `meetings[].transcript_url`: Transcript URL (url)
- `meetings[].audio_url`: Audio URL (url)
- `meetings[].video_url`: Video URL (url)
- `meetings[].meeting_link`: Meeting Link (url)
- `meetings[].calendar_id`: Calendar Event ID
- `meetings[].cal_id`: Calendar ID
- `meetings[].calendar_type`: Calendar Type
- `meetings[].participants`: Participants
- `meetings[].fireflies_users`: Fireflies Users
- `meetings[].speakers`: Speakers
- `meetings[].speakers[].id`: Speaker ID
- `meetings[].speakers[].name`: Name
- `meetings[].meeting_attendees`: Meeting Attendees
- `meetings[].meeting_attendees[].displayName`: Display Name
- `meetings[].meeting_attendees[].email`: Email (email)
- `meetings[].meeting_attendees[].phoneNumber`: Phone Number
- `meetings[].meeting_attendees[].name`: Name
- `meetings[].meeting_attendees[].location`: Location
- `meetings[].user`: Owner
- `meetings[].user.user_id`: User ID
- `meetings[].user.email`: Email (email)
- `meetings[].user.name`: Name
- `meetings[].user.num_transcripts`: Number of Transcripts (number)
- `meetings[].user.recent_meeting`: Recent Meeting ID
- `meetings[].user.minutes_consumed`: Minutes Consumed (number)
- `meetings[].user.is_admin`: Is Admin (boolean)
- `meetings[].user.integrations`: Integrations
- `meetings[].summary`: Summary
- `meetings[].summary.keywords`: Keywords
- `meetings[].summary.action_items`: Action Items
- `meetings[].summary.outline`: Outline
- `meetings[].summary.shorthand_bullet`: Shorthand Bullets
- `meetings[].summary.overview`: Overview
- `meetings[].summary.bullet_gist`: Bullet Gist
- `meetings[].summary.gist`: Gist
- `meetings[].summary.short_summary`: Short Summary
- `meetings[].summary.short_overview`: Short Overview
- `meetings[].summary.meeting_type`: Meeting Type
- `meetings[].summary.topics_discussed`: Topics Discussed
- `meetings[].summary.transcript_chapters`: Transcript Chapters
- `meetings[].meeting_info`: Meeting Info
- `meetings[].meeting_info.fred_joined`: Fred Joined (boolean)
- `meetings[].meeting_info.silent_meeting`: Silent Meeting (boolean)
- `meetings[].meeting_info.summary_status`: Summary Status

### `upload_audio`

**Upload Audio.** Submits a public HTTPS audio or video URL (mp3, mp4, wav, m4a, ogg) to Fireflies, which creates a new meeting and transcribes it. Needs a paid Fireflies plan. Each call queues a new transcription, so retries create duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audioUrl` | string | yes |  | Recording URL. Public HTTPS link to an mp3, mp4, wav, m4a or ogg file. |
| `title` | string | yes |  | Meeting Title. Name of the new meeting in Fireflies. |
| `client_reference_id` | string | no |  | Client Reference ID. Optional. Your own ID for this upload. Fireflies echoes it back in its webhooks. |
| `custom_language` | string | no |  | Language Code. Optional. Language of the recording as a code such as "es" or "de". Leave empty for English. |
| `meeting_date` | string | no |  | Meeting Date. Optional. When the meeting happened, as ISO 8601 (for example 2026-03-15 or 2026-03-15T14:30:00Z). Cannot be in the future. |
| `bypass_size_check` | string | no |  | Allow Small Files. Optional. Choose "Yes" to upload files under 50 KB, which Fireflies otherwise rejects. One of `"yes"`, `"no"`. |

Output fields:

- `success`: Success (boolean)
- `title`: Title
- `message`: Message

### `get-user-details`

**Get User Details.** Fetches one Fireflies teammate profile (name, email, admin flag, transcript count, integrations, user groups) by exact user ID. Use Get Current User for the API key owner and List Users to find IDs. Read-only and safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. Map it from an earlier step, such as a meeting's user ID. |

Output fields:

- `user_id`: User ID
- `email`: Email (email)
- `name`: Name
- `num_transcripts`: Number of Transcripts (number)
- `recent_transcript`: Recent Transcript ID
- `recent_meeting`: Recent Meeting ID
- `minutes_consumed`: Minutes Consumed (number)
- `is_admin`: Is Admin (boolean)
- `integrations`: Integrations
- `is_calendar_in_sync`: Calendar In Sync (boolean)
- `user_groups`: User Groups
- `user_groups[].id`: Group ID
- `user_groups[].name`: Name
- `user_groups[].handle`: Handle

### `search_meetings`

**Find Meetings.** Searches Fireflies meetings by keyword, date range, organizer, participant, owner or channel and returns one page of short rows (ID, title, date, short summary), newest meeting date first. Use at most one owner filter (mine or user_id), and do not combine it with organizers or participants. Use the IDs with Get Meeting, Get Meeting Summary or Get Meeting Transcript. Page with skip/next_skip. Read-only and safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `keyword` | string | no |  | Keyword. Text to look for (max 255 characters). Where to look is set by Search In. |
| `scope` | string | no |  | Search In. Where the keyword is matched: the meeting title (default), the spoken sentences, or both. One of `"title"`, `"sentences"`, `"all"`. |
| `from_date` | string | no |  | From Date. Only meetings on or after this ISO 8601 date or date-time, for example 2026-03-01 or 2026-03-01T09:00:00Z. Times without an offset are UTC. |
| `to_date` | string | no |  | To Date. Only meetings on or before this ISO 8601 date or date-time. A date alone includes the whole day (UTC). |
| `organizers` | array | no |  | Organizer Emails. Only meetings organized by any of these email addresses. |
| `participants` | array | no |  | Participant Emails. Only meetings that any of these email addresses attended. |
| `mine` | string | no |  | Only My Meetings. Choose "Yes" to return only meetings owned by the API key owner. One of `"yes"`, `"no"`. |
| `user_id` | string | no |  | Owner User ID. Only meetings owned by this Fireflies user ID (from Get Current User or List Users). |
| `channel_id` | string | no |  | Channel ID. Only meetings in this channel (from List Channels). |
| `limit` | number | no |  | Limit. Meetings per page, 1 to 50. Default 20. |
| `skip` | number | no |  | Skip. How many matching meetings to skip, for paging. Default 0. |

Output fields:

- `meetings`: Meetings
- `meetings[].id`: Meeting ID
- `meetings[].title`: Title
- `meetings[].dateString`: Date (datetime)
- `meetings[].date`: Date (Epoch ms)
- `meetings[].duration`: Duration (Minutes) (number)
- `meetings[].organizer_email`: Organizer Email (email)
- `meetings[].participants`: Participants
- `meetings[].transcript_url`: Transcript URL (url)
- `meetings[].meeting_link`: Meeting Link (url)
- `meetings[].summary`: Summary
- `meetings[].summary.short_summary`: Short Summary
- `meetings[].meeting_info`: Meeting Info
- `meetings[].meeting_info.summary_status`: Summary Status
- `count`: Count (number)
- `limit`: Limit (number)
- `skip`: Skip (number)
- `next_skip`: Next Skip (number)
- `has_more`: Has More (boolean)

### `get_meeting`

**Get Meeting.** Gets one Fireflies meeting by ID: title, date, duration, privacy, organizer, participants, speakers, attendance, channels and summary status. Has no summary or transcript text; use Get Meeting Summary or Get Meeting Transcript for those. Read-only and safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meeting_id` | string | yes |  | Meeting ID. The Fireflies meeting ID, for example from Find Meetings. |

Output fields:

- `id`: Meeting ID
- `title`: Title
- `dateString`: Date (datetime)
- `date`: Date (Epoch ms)
- `duration`: Duration (Minutes) (number)
- `privacy`: Privacy
- `organizer_email`: Organizer Email (email)
- `transcript_url`: Transcript URL (url)
- `meeting_link`: Meeting Link (url)
- `calendar_id`: Calendar Event ID
- `cal_id`: Calendar ID
- `calendar_type`: Calendar Type
- `participants`: Participants
- `fireflies_users`: Fireflies Users
- `workspace_users`: Workspace Users
- `speakers`: Speakers
- `speakers[].id`: Speaker ID
- `speakers[].name`: Name
- `meeting_attendees`: Meeting Attendees
- `meeting_attendees[].displayName`: Display Name
- `meeting_attendees[].email`: Email (email)
- `meeting_attendees[].phoneNumber`: Phone Number
- `meeting_attendees[].name`: Name
- `meeting_attendees[].location`: Location
- `meeting_attendance`: Meeting Attendance
- `meeting_attendance[].name`: Name
- `meeting_attendance[].join_time`: Join Time (datetime)
- `meeting_attendance[].leave_time`: Leave Time (datetime)
- `channels`: Channels
- `channels[].id`: Channel ID
- `channels[].title`: Title
- `meeting_info`: Meeting Info
- `meeting_info.fred_joined`: Fred Joined (boolean)
- `meeting_info.silent_meeting`: Silent Meeting (boolean)
- `meeting_info.summary_status`: Summary Status

### `get_meeting_summary`

**Get Meeting Summary.** Gets the Fireflies AI summary of one meeting by ID: overview, notes, action items, keywords, outline, topics and chapters. Check summary_status: while it is "processing" the summary may be empty, so try again later. Read-only and safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meeting_id` | string | yes |  | Meeting ID. The Fireflies meeting ID, for example from Find Meetings. |

Output fields:

- `id`: Meeting ID
- `title`: Title
- `dateString`: Date (datetime)
- `summary_status`: Summary Status
- `summary`: Summary
- `summary.keywords`: Keywords
- `summary.action_items`: Action Items
- `summary.outline`: Outline
- `summary.shorthand_bullet`: Shorthand Bullets
- `summary.overview`: Overview
- `summary.bullet_gist`: Bullet Gist
- `summary.gist`: Gist
- `summary.short_summary`: Short Summary
- `summary.short_overview`: Short Overview
- `summary.meeting_type`: Meeting Type
- `summary.topics_discussed`: Topics Discussed
- `summary.transcript_chapters`: Transcript Chapters
- `summary.notes`: Notes
- `summary.extended_sections`: Extended Sections
- `summary.extended_sections[].title`: Title
- `summary.extended_sections[].content`: Content

### `get_meeting_transcript`

**Get Meeting Transcript.** Gets the transcript of one Fireflies meeting by ID as sentences with speaker name and start/end seconds, up to 2000 sentences per call. Page with offset/next_offset while has_more is true. Use Get Meeting Summary for a short version. Read-only and safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meeting_id` | string | yes |  | Meeting ID. The Fireflies meeting ID, for example from Find Meetings. |
| `offset` | number | no |  | Offset. Number of sentences to skip. Default 0. Use next_offset from the previous call. |
| `max_sentences` | number | no |  | Max Sentences. Sentences to return, 1 to 2000. Default 500. |

Output fields:

- `id`: Meeting ID
- `title`: Title
- `dateString`: Date (datetime)
- `speakers`: Speakers
- `speakers[].id`: Speaker ID
- `speakers[].name`: Name
- `total_sentences`: Total Sentences (number)
- `offset`: Offset (number)
- `returned`: Returned (number)
- `next_offset`: Next Offset (number)
- `has_more`: Has More (boolean)
- `sentences`: Sentences
- `sentences[].index`: Index (number)
- `sentences[].speaker_name`: Speaker Name
- `sentences[].speaker_id`: Speaker ID
- `sentences[].text`: Text
- `sentences[].start_time`: Start Time (Seconds) (number)
- `sentences[].end_time`: End Time (Seconds) (number)

### `get_current_user`

**Get Current User.** Gets the Fireflies user who owns this connection: user ID, email, name, admin flag, transcript count and most recent meeting ID. Use its user_id to filter Find Meetings by owner. Read-only and safe to retry. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `user_id`: User ID
- `email`: Email (email)
- `name`: Name
- `num_transcripts`: Number of Transcripts (number)
- `recent_transcript`: Recent Transcript ID
- `recent_meeting`: Recent Meeting ID
- `minutes_consumed`: Minutes Consumed (number)
- `is_admin`: Is Admin (boolean)
- `integrations`: Integrations
- `is_calendar_in_sync`: Calendar In Sync (boolean)
- `user_groups`: User Groups
- `user_groups[].id`: Group ID
- `user_groups[].name`: Name
- `user_groups[].handle`: Handle

### `list_users`

**List Users.** Lists every user on the API key owner's Fireflies team with user ID, email, name and admin flag. Use it to find a user_id for Find Meetings or Get User Details. Read-only and safe to retry. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `users`: Users
- `users[].user_id`: User ID
- `users[].email`: Email (email)
- `users[].name`: Name
- `users[].num_transcripts`: Number of Transcripts (number)
- `users[].recent_transcript`: Recent Transcript ID
- `users[].recent_meeting`: Recent Meeting ID
- `users[].minutes_consumed`: Minutes Consumed (number)
- `users[].is_admin`: Is Admin (boolean)
- `users[].integrations`: Integrations
- `count`: Count (number)

### `list_channels`

**List Channels.** Lists the Fireflies channels visible to the API key owner (team channels plus private channels they belong to), with channel ID, title and members. Use the ID with Find Meetings or Move Meetings to Channel. Read-only and safe to retry. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `channels`: Channels
- `channels[].id`: Channel ID
- `channels[].title`: Title
- `channels[].is_private`: Private (boolean)
- `channels[].created_by`: Created By
- `channels[].created_at`: Created At (datetime)
- `channels[].updated_at`: Updated At (datetime)
- `channels[].members`: Members
- `channels[].members[].user_id`: User ID
- `channels[].members[].email`: Email (email)
- `channels[].members[].name`: Name
- `count`: Count (number)

### `list_contacts`

**List Contacts.** Lists the contacts of the API key owner (people they have met with): email, name and last meeting date, a page at a time. Use the emails as participants in Find Meetings or Ask Fred. Page with offset/next_offset. Read-only and safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Contacts to return, 1 to 500. Default 100. |
| `offset` | number | no |  | Offset. Contacts to skip. Default 0. Use next_offset from the previous call. |

Output fields:

- `contacts`: Contacts
- `contacts[].email`: Email (email)
- `contacts[].name`: Name
- `contacts[].picture`: Picture (image)
- `contacts[].last_meeting_date`: Last Meeting Date (datetime)
- `total`: Total (number)
- `offset`: Offset (number)
- `returned`: Returned (number)
- `next_offset`: Next Offset (number)
- `has_more`: Has More (boolean)

### `move_meetings_to_channel`

**Move Meetings to Channel.** Moves 1 to 5 Fireflies meetings into one channel, replacing the channel they were in. All or nothing: if one meeting cannot be moved, none are. Get channel IDs from List Channels. Repeating the call leaves the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meeting_ids` | array | yes |  | Meeting IDs. 1 to 5 Fireflies meeting IDs to move. |
| `channel_id` | string | yes |  | Channel ID. The destination channel ID, from List Channels. |

Output fields:

- `channel_id`: Channel ID
- `meetings`: Meetings
- `meetings[].id`: Meeting ID
- `meetings[].title`: Title
- `meetings[].channels`: Channels
- `meetings[].channels[].id`: Channel ID

### `update_meeting_title`

**Update Meeting Title.** Renames one Fireflies meeting. The title must be 5 to 256 characters. Fireflies only allows team admins to do this. Setting the same title again changes nothing, so it is safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meeting_id` | string | yes |  | Meeting ID. The Fireflies meeting ID to rename. |
| `title` | string | yes |  | New Title. 5 to 256 characters. |

Output fields:

- `id`: Meeting ID
- `title`: Title

### `update_meeting_privacy`

**Update Meeting Privacy.** Sets who can see one Fireflies meeting: anyone with the link, only the owner, participants, participating teammates, teammates and participants, or all teammates. Needs the meeting owner or a team admin. Setting the same value again changes nothing, so it is safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meeting_id` | string | yes |  | Meeting ID. The Fireflies meeting ID. |
| `privacy` | string | yes |  | Privacy. Who can see the meeting. One of `"link"`, `"owner"`, `"participants"`, `"participatingteammates"`, `"teammatesandparticipants"`, `"teammates"`. |

Output fields:

- `id`: Meeting ID
- `title`: Title
- `privacy`: Privacy

### `share_meeting`

**Share Meeting.** Shares one Fireflies meeting with up to 50 email addresses, who get an email invite. Needs the meeting owner or a team admin; limited to 60 shares per hour. Fails if Fireflies refuses, for example when an address already has access. Undo with Revoke Meeting Access. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meeting_id` | string | yes |  | Meeting ID. The Fireflies meeting ID to share. |
| `emails` | array | yes |  | Emails. 1 to 50 email addresses to share with. |
| `expiry_days` | number | no |  | Expires After (Days). Optional. Days until the shared access expires. Leave empty for no expiry. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `share_slug`: Share Slug
- `meeting_id`: Meeting ID
- `emails`: Emails

### `revoke_meeting_access`

**Revoke Meeting Access.** Removes the shared access that Share Meeting gave one email address. Needs the meeting owner or a team admin. Fails with object_not_found when that address has no shared access, including on a repeat call. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meeting_id` | string | yes |  | Meeting ID. The Fireflies meeting ID. |
| `email` | string | yes |  | Email. The email address to remove. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `meeting_id`: Meeting ID
- `email`: Email (email)

### `delete_meeting`

**Delete Meeting.** Permanently deletes one Fireflies meeting with its transcript, summary and recording, and returns what was deleted. Cannot be undone. Deleting another member's meeting needs a team admin. Limited to 10 deletes per minute; a repeat call fails because the meeting is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meeting_id` | string | yes |  | Meeting ID. The Fireflies meeting ID to delete. |

Output fields:

- `id`: Meeting ID
- `title`: Title
- `dateString`: Date (datetime)
- `date`: Date (Epoch ms)
- `duration`: Duration (Minutes) (number)
- `organizer_email`: Organizer Email (email)

### `ask_fred`

**Ask Fred.** Asks Fireflies' own AI (AskFred) a question about one meeting (Meeting ID) or about meetings matched by date range, organizers, participants, channels or meeting IDs (default: the last 30 days). Spends Fireflies AI credits and saves a new AskFred thread each call. Prefer Get Meeting Summary or Get Meeting Transcript when you can answer from the text yourself. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Question. The question to ask, up to 2000 characters. |
| `meeting_id` | string | no |  | Meeting ID. Ask about this one meeting. Leave empty to use the filters below instead. |
| `from_date` | string | no |  | From Date. Only meetings on or after this ISO 8601 date or date-time (at most 1 year back). |
| `to_date` | string | no |  | To Date. Only meetings on or before this ISO 8601 date or date-time. |
| `organizers` | array | no |  | Organizer Emails. |
| `participants` | array | no |  | Participant Emails. |
| `channel_ids` | array | no |  | Channel IDs. |
| `meeting_ids` | array | no |  | Meeting IDs. Only these meetings. |
| `response_language` | string | no |  | Answer Language. Optional language code for the answer, for example "en" or "es". |
| `format_mode` | string | no | `"markdown"` | Answer Format. One of `"markdown"`, `"plaintext"`. |

Output fields:

- `id`: Message ID
- `thread_id`: Thread ID
- `query`: Question
- `answer`: Answer
- `suggested_queries`: Suggested Questions
- `status`: Status
- `created_at`: Created At (datetime)

### `create_soundbite`

**Create Soundbite.** Creates a Fireflies soundbite (a short audio or video clip) from a time range of one meeting, in seconds. Get sentence start/end times from Get Meeting Transcript. Returns the clip ID with status "pending" while it renders. Each call creates a new clip, so retries duplicate. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meeting_id` | string | yes |  | Meeting ID. The Fireflies meeting ID to clip. |
| `start_time` | number | yes |  | Start Time (Seconds). Where the clip starts, in seconds from the start of the meeting. |
| `end_time` | number | yes |  | End Time (Seconds). Where the clip ends, in seconds. Must be after the start. |
| `name` | string | no |  | Name. |
| `media_type` | string | no |  | Media Type. One of `"video"`, `"audio"`. |
| `privacies` | array | no |  | Visible To. Who can see the clip. Leave empty for the Fireflies default. One of `"public"`, `"team"`, `"participants"`. |
| `summary` | string | no |  | Summary. Optional description of the clip, up to 500 characters. |

Output fields:

- `id`: Soundbite ID
- `name`: Name
- `status`: Status
- `summary`: Summary

### `add_bot_to_live_meeting`

**Add Bot to Live Meeting.** Sends the Fireflies notetaker bot into a live online meeting (Google Meet, Zoom, Teams) by its link so it records and transcribes it. Limited to 3 calls per 20 minutes per user. Each call sends another join request, so do not retry blindly. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meeting_link` | string | yes |  | Meeting Link. The https:// join link of the live meeting. |
| `title` | string | no |  | Title. |
| `meeting_password` | string | no |  | Meeting Password. Optional, up to 32 characters. |
| `duration` | number | no |  | Duration (Minutes). How long the bot stays, 15 to 120 minutes. Default 60. |
| `language` | string | no |  | Language Code. Optional meeting language code, for example "en" or "es". |

Output fields:

- `success`: Success (boolean)
- `meeting_link`: Meeting Link (url)

### `custom_api_call`

**Custom API Call.** Sends any request to the Fireflies API at https://api.fireflies.ai with the connection API key, usually POST /graphql with a GraphQL query or mutation the other actions do not cover. Returns the status, headers and body. Can change data depending on the query. Needs authentication.

Kind: write, not safe to repeat.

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

Output fields:

- `status`: Status Code (number)
- `headers`: Headers (an object whose keys vary)
- `body`: Body
