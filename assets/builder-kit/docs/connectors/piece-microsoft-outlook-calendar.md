# Microsoft Outlook Calendar

Calendar software by Microsoft

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-microsoft-outlook-calendar'
```

Categories: PRODUCTIVITY. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> If you’d like to use your own custom Azure app instead of the default app, follow the [Azure app creation guide](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app#register-an-application),
> set the **Redirect URI** to {{redirectUrl}} and add the following **Microsoft Graph (Delegated) permissions** under **API permissions**:
> - User.Read
> - Calendars.ReadWrite
> - offline_access

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cloud` | string | yes | `"login.microsoftonline.com"` | Cloud Environment. Select your Microsoft cloud environment. One of `"login.microsoftonline.com"`, `"login.microsoftonline.us"`. |

## Actions

### `create_event`

**Create a new event in a calendar.** Creates a new calendar event in a specified Microsoft Outlook calendar with a title, start time, and optional end time (defaults to 30 minutes after start), timezone, and location. Use to schedule a meeting or appointment. Not idempotent: each call adds a new event, so repeated calls create duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarId` | string | yes |  | Calendar. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Title of the event. |
| `start` | ISO date-time string | yes |  | Start date time of the event. |
| `end` | ISO date-time string | no |  | End date time of the event. By default it'll be 30 min post start time. |
| `timezone` | string | yes |  | Timezone. A value the product loads from the provider, such as an id; write the value itself. |
| `location` | string | no |  | Location. |

Output fields:

- `id`: Event ID
- `subject`: Subject
- `bodyPreview`: Body Preview
- `body`: Body
- `body.contentType`: Content Type
- `body.content`: Content (html)
- `start`: Start
- `start.dateTime`: Date and Time (datetime)
- `start.timeZone`: Time Zone
- `end`: End
- `end.dateTime`: Date and Time (datetime)
- `end.timeZone`: Time Zone
- `isAllDay`: All Day (boolean)
- `originalStartTimeZone`: Original Start Time Zone
- `originalEndTimeZone`: Original End Time Zone
- `location`: Location
- `location.displayName`: Name
- `location.locationType`: Location Type
- `location.address`: Address
- `location.coordinates`: Coordinates
- `locations`: Locations
- `organizer`: Organizer
- `organizer.emailAddress`: Email Address
- `organizer.emailAddress.name`: Name
- `organizer.emailAddress.address`: Email (email)
- `attendees`: Attendees
- `responseStatus`: My Response
- `responseStatus.response`: Response
- `responseStatus.time`: Responded At (datetime)
- `responseRequested`: Response Requested (boolean)
- `isOrganizer`: I Am Organizer (boolean)
- `isCancelled`: Cancelled (boolean)
- `isDraft`: Draft (boolean)
- `type`: Event Type
- `seriesMasterId`: Series Master ID
- `occurrenceId`: Occurrence ID
- `recurrence`: Recurrence
- `recurrence.pattern`: Pattern
- `recurrence.pattern.type`: Type
- `recurrence.pattern.interval`: Interval (number)
- `recurrence.pattern.month`: Month (number)
- `recurrence.pattern.dayOfMonth`: Day of Month (number)
- `recurrence.pattern.daysOfWeek`: Days of Week
- `recurrence.pattern.firstDayOfWeek`: First Day of Week
- `recurrence.pattern.index`: Week Index
- `recurrence.range`: Range
- `recurrence.range.type`: Type
- `recurrence.range.startDate`: Start Date (date)
- `recurrence.range.endDate`: End Date (date)
- `recurrence.range.recurrenceTimeZone`: Time Zone
- `recurrence.range.numberOfOccurrences`: Number of Occurrences (number)
- `categories`: Categories
- `importance`: Importance
- `sensitivity`: Sensitivity
- `showAs`: Show As
- `isReminderOn`: Reminder On (boolean)
- `reminderMinutesBeforeStart`: Reminder Minutes Before Start (number)
- `hasAttachments`: Has Attachments (boolean)
- `allowNewTimeProposals`: Allows New Time Proposals (boolean)
- `hideAttendees`: Attendees Hidden (boolean)
- `isOnlineMeeting`: Online Meeting (boolean)
- `onlineMeetingProvider`: Online Meeting Provider
- `onlineMeetingUrl`: Online Meeting URL (url)
- `onlineMeeting`: Online Meeting Details
- `onlineMeeting.joinUrl`: Join URL (url)
- `webLink`: Outlook Link (url)
- `iCalUId`: iCalendar UID
- `uid`: UID
- `transactionId`: Transaction ID
- `changeKey`: Change Key
- `['@odata.etag']`: ETag
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)

### `delete_event`

**Delete an event in a calendar.** Permanently deletes a specific event from a Microsoft Outlook calendar, identified by its calendar and event ID. Use to remove a known meeting or appointment. Requires the exact event ID. Not strictly idempotent: a repeat call for an already-deleted event will error, though no new side effect occurs. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarId` | string | yes |  | Calendar. A value the product loads from the provider, such as an id; write the value itself. |
| `eventId` | string | yes |  | Event ID. |

### `list_events`

**List events in a calendar.** Retrieves events from a specified Microsoft Outlook calendar. Leave the filter empty to fetch all events, or supply an OData $filter expression to narrow results to matching events. Use to look up or browse existing events. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarId` | string | yes |  | Calendar. A value the product loads from the provider, such as an id; write the value itself. |
| `filter` | string | no |  | Filter. Search query filter, see: https://learn.microsoft.com/en-us/graph/filter-query-parameter. |

Output fields:

- `value`: Events
- `value[].id`: Event ID
- `value[].subject`: Subject
- `value[].bodyPreview`: Body Preview
- `value[].body`: Body
- `value[].body.contentType`: Content Type
- `value[].body.content`: Content (html)
- `value[].start`: Start
- `value[].start.dateTime`: Date and Time (datetime)
- `value[].start.timeZone`: Time Zone
- `value[].end`: End
- `value[].end.dateTime`: Date and Time (datetime)
- `value[].end.timeZone`: Time Zone
- `value[].isAllDay`: All Day (boolean)
- `value[].originalStartTimeZone`: Original Start Time Zone
- `value[].originalEndTimeZone`: Original End Time Zone
- `value[].location`: Location
- `value[].location.displayName`: Name
- `value[].location.locationType`: Location Type
- `value[].location.address`: Address
- `value[].location.coordinates`: Coordinates
- `value[].locations`: Locations
- `value[].locations[].displayName`: Name
- `value[].locations[].locationType`: Location Type
- `value[].locations[].address`: Address
- `value[].locations[].coordinates`: Coordinates
- `value[].locations[].uniqueId`: Unique ID
- `value[].locations[].uniqueIdType`: Unique ID Type
- `value[].organizer`: Organizer
- `value[].organizer.emailAddress`: Email Address
- `value[].organizer.emailAddress.name`: Name
- `value[].organizer.emailAddress.address`: Email (email)
- `value[].attendees`: Attendees
- `value[].attendees[].type`: Type
- `value[].attendees[].status`: Status
- `value[].attendees[].status.response`: Response
- `value[].attendees[].status.time`: Responded At (datetime)
- `value[].attendees[].emailAddress`: Email Address
- `value[].attendees[].emailAddress.name`: Name
- `value[].attendees[].emailAddress.address`: Email (email)
- `value[].responseStatus`: My Response
- `value[].responseStatus.response`: Response
- `value[].responseStatus.time`: Responded At (datetime)
- `value[].responseRequested`: Response Requested (boolean)
- `value[].isOrganizer`: I Am Organizer (boolean)
- `value[].isCancelled`: Cancelled (boolean)
- `value[].isDraft`: Draft (boolean)
- `value[].type`: Event Type
- `value[].seriesMasterId`: Series Master ID
- `value[].occurrenceId`: Occurrence ID
- `value[].recurrence`: Recurrence
- `value[].recurrence.pattern`: Pattern
- `value[].recurrence.pattern.type`: Type
- `value[].recurrence.pattern.interval`: Interval (number)
- `value[].recurrence.pattern.month`: Month (number)
- `value[].recurrence.pattern.dayOfMonth`: Day of Month (number)
- `value[].recurrence.pattern.daysOfWeek`: Days of Week
- `value[].recurrence.pattern.firstDayOfWeek`: First Day of Week
- `value[].recurrence.pattern.index`: Week Index
- `value[].recurrence.range`: Range
- `value[].recurrence.range.type`: Type
- `value[].recurrence.range.startDate`: Start Date (date)
- `value[].recurrence.range.endDate`: End Date (date)
- `value[].recurrence.range.recurrenceTimeZone`: Time Zone
- `value[].recurrence.range.numberOfOccurrences`: Number of Occurrences (number)
- `value[].categories`: Categories
- `value[].importance`: Importance
- `value[].sensitivity`: Sensitivity
- `value[].showAs`: Show As
- `value[].isReminderOn`: Reminder On (boolean)
- `value[].reminderMinutesBeforeStart`: Reminder Minutes Before Start (number)
- `value[].hasAttachments`: Has Attachments (boolean)
- `value[].allowNewTimeProposals`: Allows New Time Proposals (boolean)
- `value[].hideAttendees`: Attendees Hidden (boolean)
- `value[].isOnlineMeeting`: Online Meeting (boolean)
- `value[].onlineMeetingProvider`: Online Meeting Provider
- `value[].onlineMeetingUrl`: Online Meeting URL (url)
- `value[].onlineMeeting`: Online Meeting Details
- `value[].onlineMeeting.joinUrl`: Join URL (url)
- `value[].webLink`: Outlook Link (url)
- `value[].iCalUId`: iCalendar UID
- `value[].uid`: UID
- `value[].transactionId`: Transaction ID
- `value[].changeKey`: Change Key
- `value[].['@odata.etag']`: ETag
- `value[].createdDateTime`: Created At (datetime)
- `value[].lastModifiedDateTime`: Last Modified At (datetime)

### `microsoft_outlook_calendar_add_event_attachment`

**Add Event Attachment.** Attaches a file to an event and returns the new attachment with its ID. The file must be 3 MB or smaller; larger files are rejected. Each call adds another attachment, even with the same file. The event ID comes from List Events or Create Event. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |
| `file` | file | yes |  | File. The file to attach, 3 MB or smaller. Files are not supported; an action that needs one fails. |
| `name` | string | no |  | Name. Attachment name shown on the event. Defaults to the file name. |
| `contentType` | string | no |  | Content Type. MIME type of the file, e.g. "application/pdf". |

Output fields:

- `id`: Attachment ID
- `name`: File Name
- `contentType`: Content Type
- `size`: Size (filesize)
- `isInline`: Inline (boolean)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `contentBytes`: Content (Base64)
- `contentId`: Content ID
- `contentLocation`: Content Location

### `microsoft_outlook_calendar_delete_event_attachment`

**Delete Event Attachment.** Permanently removes one attachment from an event; it cannot be recovered. Deleting an attachment that is already gone also succeeds. The attachment ID comes from List Event Attachments or Add Event Attachment. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID, from List Event Attachments or Add Event Attachment. |

Output fields:

- `success`: Success (boolean)

### `microsoft_outlook_calendar_get_event_attachment`

**Get Event Attachment.** Gets one attachment of an event by ID, including its name, content type, size and, for file attachments, the base64 content in contentBytes. The attachment ID comes from List Event Attachments or Add Event Attachment. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID, from List Event Attachments or Add Event Attachment. |

Output fields:

- `id`: Attachment ID
- `name`: File Name
- `contentType`: Content Type
- `size`: Size (filesize)
- `isInline`: Inline (boolean)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `contentBytes`: Content (Base64)
- `contentId`: Content ID
- `contentLocation`: Content Location

### `microsoft_outlook_calendar_list_event_attachments`

**List Event Attachments.** Lists the attachments of one event with their ID, name, content type, size and inline flag, without the file content. Use it to find the attachment ID that Get Event Attachment and Delete Event Attachment take; Get Event Attachment returns the content. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |

Output fields:

- `value`: Attachments
- `value[].id`: Attachment ID
- `value[].name`: File Name
- `value[].contentType`: Content Type
- `value[].size`: Size (filesize)
- `value[].isInline`: Inline (boolean)
- `value[].lastModifiedDateTime`: Last Modified At (datetime)

### `microsoft_outlook_calendar_create_calendar_group`

**Create Calendar Group.** Creates a new, empty calendar group and returns it with its ID; add calendars to it with Create Calendar in Group. Calling it twice creates two groups, so check List Calendar Groups first. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Name of the new calendar group. |

Output fields:

- `id`: Calendar Group ID
- `name`: Name
- `classId`: Class ID
- `changeKey`: Change Key

### `microsoft_outlook_calendar_create_calendar_in_group`

**Create Calendar in Group.** Creates a new calendar inside the given calendar group, whose ID comes from List Calendar Groups, and returns it with its ID. Use Create Calendar for the default group. Calling it twice creates two calendars, so check List Calendars in Group first. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarGroupId` | string | yes |  | Calendar Group ID. Calendar group ID, from List Calendar Groups. |
| `name` | string | yes |  | Name. Name of the new calendar. |
| `color` | string | no |  | Color. Color theme that distinguishes the calendar in Outlook. One of `"auto"`, `"lightBlue"`, `"lightGreen"`, `"lightOrange"`, `"lightGray"`, `"lightYellow"`, `"lightTeal"`, `"lightPink"`, `"lightBrown"`, `"lightRed"`, `"maxColor"`. |

Output fields:

- `id`: Calendar ID
- `name`: Name
- `color`: Color
- `hexColor`: Hex Color
- `isDefaultCalendar`: Default Calendar (boolean)
- `owner`: Owner
- `owner.name`: Name
- `owner.address`: Email (email)
- `canEdit`: Can Edit (boolean)
- `canShare`: Can Share (boolean)
- `canViewPrivateItems`: Can View Private Items (boolean)
- `isRemovable`: Removable (boolean)
- `isTallyingResponses`: Tallies Responses (boolean)
- `allowedOnlineMeetingProviders`: Allowed Online Meeting Providers
- `defaultOnlineMeetingProvider`: Default Online Meeting Provider
- `groupClassId`: Calendar Group Class ID
- `changeKey`: Change Key

### `microsoft_outlook_calendar_delete_calendar_group`

**Delete Calendar Group.** Deletes a calendar group, whose ID comes from List Calendar Groups. The default calendar group can't be deleted. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarGroupId` | string | yes |  | Calendar Group ID. Calendar group ID, from List Calendar Groups. |

Output fields:

- `success`: Success (boolean)

### `microsoft_outlook_calendar_get_calendar_group`

**Get Calendar Group.** Gets one calendar group's name, class ID and change key by its ID, from List Calendar Groups. Use List Calendars in Group for the calendars it holds. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarGroupId` | string | yes |  | Calendar Group ID. Calendar group ID, from List Calendar Groups. |

Output fields:

- `id`: Calendar Group ID
- `name`: Name
- `classId`: Class ID
- `changeKey`: Change Key

### `microsoft_outlook_calendar_list_calendar_groups`

**List Calendar Groups.** Lists the signed-in user's calendar groups with their IDs and names. Use it to find the calendar group ID that List Calendars in Group and Create Calendar in Group take. Returns @odata.nextLink when more pages exist; pass it as Page URL. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of items to return in this page (1-1000). Defaults to 50. |
| `pageUrl` | string | no |  | Page URL. The @odata.nextLink from a previous call of this action, to fetch the next page. When set, the other filters are ignored because the link already carries them. |

Output fields:

- `value`: Calendar Groups
- `value[].id`: Calendar Group ID
- `value[].name`: Name
- `value[].classId`: Class ID
- `value[].changeKey`: Change Key
- `['@odata.nextLink']`: Next Page URL (url)

### `microsoft_outlook_calendar_list_calendars_in_group`

**List Calendars in Group.** Lists the calendars in one calendar group, with ID, name, color, owner and edit rights; the group ID comes from List Calendar Groups. Use List Calendars for every calendar across groups. Returns @odata.nextLink when more pages exist; pass it as Page URL. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarGroupId` | string | yes |  | Calendar Group ID. Calendar group ID, from List Calendar Groups. |
| `limit` | number | no |  | Limit. Maximum number of items to return in this page (1-1000). Defaults to 50. |
| `pageUrl` | string | no |  | Page URL. The @odata.nextLink from a previous call of this action, to fetch the next page. When set, the other filters are ignored because the link already carries them. |

Output fields:

- `value`: Calendars
- `value[].id`: Calendar ID
- `value[].name`: Name
- `value[].color`: Color
- `value[].hexColor`: Hex Color
- `value[].isDefaultCalendar`: Default Calendar (boolean)
- `value[].owner`: Owner
- `value[].owner.name`: Name
- `value[].owner.address`: Email (email)
- `value[].canEdit`: Can Edit (boolean)
- `value[].canShare`: Can Share (boolean)
- `value[].canViewPrivateItems`: Can View Private Items (boolean)
- `value[].isRemovable`: Removable (boolean)
- `value[].isTallyingResponses`: Tallies Responses (boolean)
- `value[].allowedOnlineMeetingProviders`: Allowed Online Meeting Providers
- `value[].defaultOnlineMeetingProvider`: Default Online Meeting Provider
- `value[].groupClassId`: Calendar Group Class ID
- `value[].changeKey`: Change Key
- `['@odata.nextLink']`: Next Page URL (url)

### `microsoft_outlook_calendar_update_calendar_group`

**Update Calendar Group.** Renames a calendar group, whose ID comes from List Calendar Groups, and returns the updated group. The name is the only writable field. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarGroupId` | string | yes |  | Calendar Group ID. Calendar group ID, from List Calendar Groups. |
| `name` | string | yes |  | Name. New calendar group name. |

Output fields:

- `id`: Calendar Group ID
- `name`: Name
- `classId`: Class ID
- `changeKey`: Change Key

### `microsoft_outlook_calendar_create_calendar`

**Create Calendar.** Creates a new calendar in the signed-in user's default calendar group and returns it with its ID. Use Create Calendar in Group to place it in another group. Calling it twice creates two calendars, so check List Calendars first. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Name of the new calendar. |
| `color` | string | no |  | Color. Color theme that distinguishes the calendar in Outlook. One of `"auto"`, `"lightBlue"`, `"lightGreen"`, `"lightOrange"`, `"lightGray"`, `"lightYellow"`, `"lightTeal"`, `"lightPink"`, `"lightBrown"`, `"lightRed"`, `"maxColor"`. |

Output fields:

- `id`: Calendar ID
- `name`: Name
- `color`: Color
- `hexColor`: Hex Color
- `isDefaultCalendar`: Default Calendar (boolean)
- `owner`: Owner
- `owner.name`: Name
- `owner.address`: Email (email)
- `canEdit`: Can Edit (boolean)
- `canShare`: Can Share (boolean)
- `canViewPrivateItems`: Can View Private Items (boolean)
- `isRemovable`: Removable (boolean)
- `isTallyingResponses`: Tallies Responses (boolean)
- `allowedOnlineMeetingProviders`: Allowed Online Meeting Providers
- `defaultOnlineMeetingProvider`: Default Online Meeting Provider
- `groupClassId`: Calendar Group Class ID
- `changeKey`: Change Key

### `microsoft_outlook_calendar_delete_calendar`

**Delete Calendar.** Deletes a calendar and every event in it; the items move to Recoverable Items, while Permanently Delete Calendar purges them. The default calendar can't be deleted. Calendar IDs come from List Calendars or List Calendars in Group. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarId` | string | yes |  | Calendar ID. Calendar ID, from List Calendars or List Calendars in Group. |

Output fields:

- `success`: Success (boolean)

### `microsoft_outlook_calendar_get_calendar`

**Get Calendar.** Gets one calendar's name, color, owner, edit and share rights and whether it is the default. Leave Calendar ID empty to get the signed-in user's default calendar; calendar IDs come from List Calendars or List Calendars in Group. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarId` | string | no |  | Calendar ID. Calendar ID, from List Calendars or List Calendars in Group. Leave empty for the default calendar. |

Output fields:

- `id`: Calendar ID
- `name`: Name
- `color`: Color
- `hexColor`: Hex Color
- `isDefaultCalendar`: Default Calendar (boolean)
- `owner`: Owner
- `owner.name`: Name
- `owner.address`: Email (email)
- `canEdit`: Can Edit (boolean)
- `canShare`: Can Share (boolean)
- `canViewPrivateItems`: Can View Private Items (boolean)
- `isRemovable`: Removable (boolean)
- `isTallyingResponses`: Tallies Responses (boolean)
- `allowedOnlineMeetingProviders`: Allowed Online Meeting Providers
- `defaultOnlineMeetingProvider`: Default Online Meeting Provider
- `groupClassId`: Calendar Group Class ID
- `changeKey`: Change Key

### `microsoft_outlook_calendar_list_calendars`

**List Calendars.** Lists every calendar in the signed-in user's mailbox, across all calendar groups, with its ID, name, color, owner and edit rights. Use it to find the calendar ID other actions take; List Calendars in Group narrows to one group. Returns @odata.nextLink when more pages exist; pass it as Page URL. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of items to return in this page (1-1000). Defaults to 50. |
| `pageUrl` | string | no |  | Page URL. The @odata.nextLink from a previous call of this action, to fetch the next page. When set, the other filters are ignored because the link already carries them. |

Output fields:

- `value`: Calendars
- `value[].id`: Calendar ID
- `value[].name`: Name
- `value[].color`: Color
- `value[].hexColor`: Hex Color
- `value[].isDefaultCalendar`: Default Calendar (boolean)
- `value[].owner`: Owner
- `value[].owner.name`: Name
- `value[].owner.address`: Email (email)
- `value[].canEdit`: Can Edit (boolean)
- `value[].canShare`: Can Share (boolean)
- `value[].canViewPrivateItems`: Can View Private Items (boolean)
- `value[].isRemovable`: Removable (boolean)
- `value[].isTallyingResponses`: Tallies Responses (boolean)
- `value[].allowedOnlineMeetingProviders`: Allowed Online Meeting Providers
- `value[].defaultOnlineMeetingProvider`: Default Online Meeting Provider
- `value[].groupClassId`: Calendar Group Class ID
- `value[].changeKey`: Change Key
- `['@odata.nextLink']`: Next Page URL (url)

### `microsoft_outlook_calendar_permanently_delete_calendar`

**Permanently Delete Calendar.** Permanently deletes a calendar and every event in it, bypassing Recoverable Items so nothing can be restored; prefer Delete Calendar when recovery may be needed. Calendar IDs come from List Calendars or List Calendars in Group. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarId` | string | yes |  | Calendar ID. Calendar ID, from List Calendars or List Calendars in Group. |

Output fields:

- `success`: Success (boolean)

### `microsoft_outlook_calendar_update_calendar`

**Update Calendar.** Changes only the fields you set on a calendar (name, color, default flag) and returns the updated calendar. Calendar IDs come from List Calendars or List Calendars in Group. At least one field must be set. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarId` | string | yes |  | Calendar ID. Calendar ID, from List Calendars or List Calendars in Group. |
| `name` | string | no |  | Name. New calendar name. |
| `color` | string | no |  | Color. Color theme that distinguishes the calendar in Outlook. One of `"auto"`, `"lightBlue"`, `"lightGreen"`, `"lightOrange"`, `"lightGray"`, `"lightYellow"`, `"lightTeal"`, `"lightPink"`, `"lightBrown"`, `"lightRed"`, `"maxColor"`. |
| `isDefaultCalendar` | string | no |  | Is Default Calendar. Whether this calendar is the user's default calendar. One of `"true"`, `"false"`. |

Output fields:

- `id`: Calendar ID
- `name`: Name
- `color`: Color
- `hexColor`: Hex Color
- `isDefaultCalendar`: Default Calendar (boolean)
- `owner`: Owner
- `owner.name`: Name
- `owner.address`: Email (email)
- `canEdit`: Can Edit (boolean)
- `canShare`: Can Share (boolean)
- `canViewPrivateItems`: Can View Private Items (boolean)
- `isRemovable`: Removable (boolean)
- `isTallyingResponses`: Tallies Responses (boolean)
- `allowedOnlineMeetingProviders`: Allowed Online Meeting Providers
- `defaultOnlineMeetingProvider`: Default Online Meeting Provider
- `groupClassId`: Calendar Group Class ID
- `changeKey`: Change Key

### `microsoft_outlook_calendar_create_event`

**Create Event.** Creates an event in the user's default calendar, or in one calendar when Calendar ID is set (from List Calendars). When attendees are given, Outlook sends each of them a meeting invitation immediately. Not idempotent: every call creates a new event, so check Get Calendar View before retrying. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subject` | string | yes |  | Subject. |
| `start` | string | yes |  | Start. Start as a local date-time without offset, e.g. "2026-11-01T09:00:00", read in Time Zone. For an all-day event use midnight. |
| `end` | string | yes |  | End. End as a local date-time without offset, e.g. "2026-11-01T10:00:00", read in Time Zone. For an all-day event use midnight of the following day. |
| `timeZone` | string | no |  | Time Zone. Time zone of Start and End, IANA or Windows name, e.g. "Europe/London" or "Pacific Standard Time" (see Get Supported Time Zones). Defaults to UTC. |
| `calendarId` | string | no |  | Calendar ID. Calendar ID, from List Calendars. Leave empty for the user's default calendar. |
| `bodyContent` | string | no |  | Body. Event description. |
| `bodyContentType` | string | no |  | Body Type. Format of Body. Defaults to text. One of `"text"`, `"html"`. |
| `location` | string | no |  | Location. Location display name, e.g. a room or address. |
| `attendees` | array | no |  | Attendees. People to invite; each one receives a meeting invitation when the event is created. Each item: { `email`, `name`?, `type`? }. |
| `isAllDay` | string | no |  | All Day. Whether the event lasts whole days. Start and End must then be midnight in Time Zone. One of `"true"`, `"false"`. |
| `isOnlineMeeting` | string | no |  | Online Meeting. Whether to add an online meeting link using the mailbox's default provider, e.g. Teams. One of `"true"`, `"false"`. |
| `showAs` | string | no |  | Show As. Free/busy status shown for the event. Defaults to busy. One of `"free"`, `"tentative"`, `"busy"`, `"oof"`, `"workingElsewhere"`, `"unknown"`. |
| `importance` | string | no |  | Importance. One of `"low"`, `"normal"`, `"high"`. |
| `sensitivity` | string | no |  | Sensitivity. One of `"normal"`, `"personal"`, `"private"`, `"confidential"`. |
| `categories` | array | no |  | Categories. Category names, e.g. "Red category". |
| `isReminderOn` | string | no |  | Reminder On. One of `"true"`, `"false"`. |
| `reminderMinutesBeforeStart` | number | no |  | Reminder Minutes Before Start. |
| `allowNewTimeProposals` | string | no |  | Allow New Time Proposals. Whether attendees may propose another time. Defaults to true. One of `"true"`, `"false"`. |
| `recurrence` | JSON | no |  | Recurrence. Graph patternedRecurrence object, e.g. {"pattern":{"type":"weekly","interval":1,"daysOfWeek":["monday"]},"range":{"type":"endDate","startDate":"2026-11-02","endDate":"2026-12-28"}}. Leave empty for a single event. |

Output fields:

- `id`: Event ID
- `subject`: Subject
- `bodyPreview`: Body Preview
- `body`: Body
- `body.contentType`: Content Type
- `body.content`: Content (html)
- `start`: Start
- `start.dateTime`: Date and Time (datetime)
- `start.timeZone`: Time Zone
- `end`: End
- `end.dateTime`: Date and Time (datetime)
- `end.timeZone`: Time Zone
- `isAllDay`: All Day (boolean)
- `originalStartTimeZone`: Original Start Time Zone
- `originalEndTimeZone`: Original End Time Zone
- `location`: Location
- `location.displayName`: Name
- `location.locationType`: Location Type
- `location.address`: Address
- `location.coordinates`: Coordinates
- `locations`: Locations
- `locations[].displayName`: Name
- `locations[].locationType`: Location Type
- `locations[].address`: Address
- `locations[].coordinates`: Coordinates
- `locations[].uniqueId`: Unique ID
- `locations[].uniqueIdType`: Unique ID Type
- `organizer`: Organizer
- `organizer.emailAddress`: Email Address
- `organizer.emailAddress.name`: Name
- `organizer.emailAddress.address`: Email (email)
- `attendees`: Attendees
- `attendees[].type`: Type
- `attendees[].status`: Status
- `attendees[].status.response`: Response
- `attendees[].status.time`: Responded At (datetime)
- `attendees[].emailAddress`: Email Address
- `attendees[].emailAddress.name`: Name
- `attendees[].emailAddress.address`: Email (email)
- `responseStatus`: My Response
- `responseStatus.response`: Response
- `responseStatus.time`: Responded At (datetime)
- `responseRequested`: Response Requested (boolean)
- `isOrganizer`: I Am Organizer (boolean)
- `isCancelled`: Cancelled (boolean)
- `isDraft`: Draft (boolean)
- `type`: Event Type
- `seriesMasterId`: Series Master ID
- `occurrenceId`: Occurrence ID
- `recurrence`: Recurrence
- `recurrence.pattern`: Pattern
- `recurrence.pattern.type`: Type
- `recurrence.pattern.interval`: Interval (number)
- `recurrence.pattern.month`: Month (number)
- `recurrence.pattern.dayOfMonth`: Day of Month (number)
- `recurrence.pattern.daysOfWeek`: Days of Week
- `recurrence.pattern.firstDayOfWeek`: First Day of Week
- `recurrence.pattern.index`: Week Index
- `recurrence.range`: Range
- `recurrence.range.type`: Type
- `recurrence.range.startDate`: Start Date (date)
- `recurrence.range.endDate`: End Date (date)
- `recurrence.range.recurrenceTimeZone`: Time Zone
- `recurrence.range.numberOfOccurrences`: Number of Occurrences (number)
- `categories`: Categories
- `importance`: Importance
- `sensitivity`: Sensitivity
- `showAs`: Show As
- `isReminderOn`: Reminder On (boolean)
- `reminderMinutesBeforeStart`: Reminder Minutes Before Start (number)
- `hasAttachments`: Has Attachments (boolean)
- `allowNewTimeProposals`: Allows New Time Proposals (boolean)
- `hideAttendees`: Attendees Hidden (boolean)
- `isOnlineMeeting`: Online Meeting (boolean)
- `onlineMeetingProvider`: Online Meeting Provider
- `onlineMeetingUrl`: Online Meeting URL (url)
- `onlineMeeting`: Online Meeting Details
- `onlineMeeting.joinUrl`: Join URL (url)
- `webLink`: Outlook Link (url)
- `iCalUId`: iCalendar UID
- `uid`: UID
- `transactionId`: Transaction ID
- `changeKey`: Change Key
- `['@odata.etag']`: ETag
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)

### `microsoft_outlook_calendar_delete_event`

**Delete Event.** Deletes an event by its ID (from List Events, Get Calendar View or Create Event), moving it to the Deleted Items folder where it can still be recovered. If the signed-in user organizes a meeting with attendees, they receive a cancellation. Use Permanently Delete Event to remove it beyond recovery. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |

Output fields:

- `success`: Success (boolean)

### `microsoft_outlook_calendar_get_calendar_view_delta`

**Get Calendar View Delta.** Incrementally syncs the events in a date range. The first call takes Start and End and returns every event in the range; keep passing @odata.nextLink as Page URL until the response carries @odata.deltaLink instead, then store that deltaLink and later pass it as Page URL to get only events added, changed or deleted (marked "@removed") since then. Start and End are only needed on the first call. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDateTime` | string | no |  | Start. Start of the range as ISO 8601, e.g. "2026-11-01T00:00:00Z". Required unless Page URL is set. |
| `endDateTime` | string | no |  | End. End of the range as ISO 8601, e.g. "2026-12-01T00:00:00Z". Required unless Page URL is set. |
| `calendarId` | string | no |  | Calendar ID. Calendar ID, from List Calendars. Leave empty for the user's default calendar. |
| `limit` | number | no |  | Limit. Maximum number of items to return in this page (1-1000). Defaults to 50. |
| `pageUrl` | string | no |  | Page URL. The @odata.nextLink or @odata.deltaLink from a previous call of this action. When set, Start, End and Calendar ID are ignored because the link already carries them. |
| `timeZone` | string | no |  | Output Time Zone. Time zone for the start and end times in the response, e.g. "Pacific Standard Time" or "Europe/London" (see Get Supported Time Zones). Defaults to UTC. |

Output fields:

- `value`: Changed Events
- `value[].id`: Event ID
- `value[].subject`: Subject
- `value[].bodyPreview`: Body Preview
- `value[].body`: Body
- `value[].body.contentType`: Content Type
- `value[].body.content`: Content (html)
- `value[].start`: Start
- `value[].start.dateTime`: Date and Time (datetime)
- `value[].start.timeZone`: Time Zone
- `value[].end`: End
- `value[].end.dateTime`: Date and Time (datetime)
- `value[].end.timeZone`: Time Zone
- `value[].isAllDay`: All Day (boolean)
- `value[].originalStartTimeZone`: Original Start Time Zone
- `value[].originalEndTimeZone`: Original End Time Zone
- `value[].location`: Location
- `value[].location.displayName`: Name
- `value[].location.locationType`: Location Type
- `value[].location.address`: Address
- `value[].location.coordinates`: Coordinates
- `value[].locations`: Locations
- `value[].organizer`: Organizer
- `value[].organizer.emailAddress`: Email Address
- `value[].organizer.emailAddress.name`: Name
- `value[].organizer.emailAddress.address`: Email (email)
- `value[].attendees`: Attendees
- `value[].responseStatus`: My Response
- `value[].responseStatus.response`: Response
- `value[].responseStatus.time`: Responded At (datetime)
- `value[].responseRequested`: Response Requested (boolean)
- `value[].isOrganizer`: I Am Organizer (boolean)
- `value[].isCancelled`: Cancelled (boolean)
- `value[].isDraft`: Draft (boolean)
- `value[].type`: Event Type
- `value[].seriesMasterId`: Series Master ID
- `value[].occurrenceId`: Occurrence ID
- `value[].recurrence`: Recurrence
- `value[].recurrence.pattern`: Pattern
- `value[].recurrence.pattern.type`: Type
- `value[].recurrence.pattern.interval`: Interval (number)
- `value[].recurrence.pattern.month`: Month (number)
- `value[].recurrence.pattern.dayOfMonth`: Day of Month (number)
- `value[].recurrence.pattern.daysOfWeek`: Days of Week
- `value[].recurrence.pattern.firstDayOfWeek`: First Day of Week
- `value[].recurrence.pattern.index`: Week Index
- `value[].recurrence.range`: Range
- `value[].recurrence.range.type`: Type
- `value[].recurrence.range.startDate`: Start Date (date)
- `value[].recurrence.range.endDate`: End Date (date)
- `value[].recurrence.range.recurrenceTimeZone`: Time Zone
- `value[].recurrence.range.numberOfOccurrences`: Number of Occurrences (number)
- `value[].categories`: Categories
- `value[].importance`: Importance
- `value[].sensitivity`: Sensitivity
- `value[].showAs`: Show As
- `value[].isReminderOn`: Reminder On (boolean)
- `value[].reminderMinutesBeforeStart`: Reminder Minutes Before Start (number)
- `value[].hasAttachments`: Has Attachments (boolean)
- `value[].allowNewTimeProposals`: Allows New Time Proposals (boolean)
- `value[].hideAttendees`: Attendees Hidden (boolean)
- `value[].isOnlineMeeting`: Online Meeting (boolean)
- `value[].onlineMeetingProvider`: Online Meeting Provider
- `value[].onlineMeetingUrl`: Online Meeting URL (url)
- `value[].onlineMeeting`: Online Meeting Details
- `value[].onlineMeeting.joinUrl`: Join URL (url)
- `value[].webLink`: Outlook Link (url)
- `value[].iCalUId`: iCalendar UID
- `value[].uid`: UID
- `value[].transactionId`: Transaction ID
- `value[].changeKey`: Change Key
- `value[].['@odata.etag']`: ETag
- `value[].createdDateTime`: Created At (datetime)
- `value[].lastModifiedDateTime`: Last Modified At (datetime)
- `value[].['@removed']`: Removed
- `value[].['@removed'].reason`: Removal Reason
- `['@odata.nextLink']`: Next Page URL (url)
- `['@odata.deltaLink']`: Delta URL (url)

### `microsoft_outlook_calendar_get_calendar_view`

**Get Calendar View.** Lists the events, occurrences and exceptions of recurring series that fall between Start and End, in the user's default calendar or in one calendar when Calendar ID is set. Use it to answer what is on the calendar in a period; List Events returns series masters instead of occurrences. Returns @odata.nextLink when more pages exist; pass it as Page URL. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDateTime` | string | yes |  | Start. Start of the range as ISO 8601, e.g. "2026-11-01T00:00:00Z". Without an offset it is read as UTC. |
| `endDateTime` | string | yes |  | End. End of the range as ISO 8601, e.g. "2026-11-08T00:00:00Z". Without an offset it is read as UTC. |
| `calendarId` | string | no |  | Calendar ID. Calendar ID, from List Calendars. Leave empty for the user's default calendar. |
| `limit` | number | no |  | Limit. Maximum number of items to return in this page (1-1000). Defaults to 50. |
| `pageUrl` | string | no |  | Page URL. The @odata.nextLink from a previous call of this action, to fetch the next page. When set, the other filters are ignored because the link already carries them. |
| `timeZone` | string | no |  | Output Time Zone. Time zone for the start and end times in the response, e.g. "Pacific Standard Time" or "Europe/London" (see Get Supported Time Zones). Defaults to UTC. |

Output fields:

- `value`: Events
- `value[].id`: Event ID
- `value[].subject`: Subject
- `value[].bodyPreview`: Body Preview
- `value[].body`: Body
- `value[].body.contentType`: Content Type
- `value[].body.content`: Content (html)
- `value[].start`: Start
- `value[].start.dateTime`: Date and Time (datetime)
- `value[].start.timeZone`: Time Zone
- `value[].end`: End
- `value[].end.dateTime`: Date and Time (datetime)
- `value[].end.timeZone`: Time Zone
- `value[].isAllDay`: All Day (boolean)
- `value[].originalStartTimeZone`: Original Start Time Zone
- `value[].originalEndTimeZone`: Original End Time Zone
- `value[].location`: Location
- `value[].location.displayName`: Name
- `value[].location.locationType`: Location Type
- `value[].location.address`: Address
- `value[].location.coordinates`: Coordinates
- `value[].locations`: Locations
- `value[].locations[].displayName`: Name
- `value[].locations[].locationType`: Location Type
- `value[].locations[].address`: Address
- `value[].locations[].coordinates`: Coordinates
- `value[].locations[].uniqueId`: Unique ID
- `value[].locations[].uniqueIdType`: Unique ID Type
- `value[].organizer`: Organizer
- `value[].organizer.emailAddress`: Email Address
- `value[].organizer.emailAddress.name`: Name
- `value[].organizer.emailAddress.address`: Email (email)
- `value[].attendees`: Attendees
- `value[].attendees[].type`: Type
- `value[].attendees[].status`: Status
- `value[].attendees[].status.response`: Response
- `value[].attendees[].status.time`: Responded At (datetime)
- `value[].attendees[].emailAddress`: Email Address
- `value[].attendees[].emailAddress.name`: Name
- `value[].attendees[].emailAddress.address`: Email (email)
- `value[].responseStatus`: My Response
- `value[].responseStatus.response`: Response
- `value[].responseStatus.time`: Responded At (datetime)
- `value[].responseRequested`: Response Requested (boolean)
- `value[].isOrganizer`: I Am Organizer (boolean)
- `value[].isCancelled`: Cancelled (boolean)
- `value[].isDraft`: Draft (boolean)
- `value[].type`: Event Type
- `value[].seriesMasterId`: Series Master ID
- `value[].occurrenceId`: Occurrence ID
- `value[].recurrence`: Recurrence
- `value[].recurrence.pattern`: Pattern
- `value[].recurrence.pattern.type`: Type
- `value[].recurrence.pattern.interval`: Interval (number)
- `value[].recurrence.pattern.month`: Month (number)
- `value[].recurrence.pattern.dayOfMonth`: Day of Month (number)
- `value[].recurrence.pattern.daysOfWeek`: Days of Week
- `value[].recurrence.pattern.firstDayOfWeek`: First Day of Week
- `value[].recurrence.pattern.index`: Week Index
- `value[].recurrence.range`: Range
- `value[].recurrence.range.type`: Type
- `value[].recurrence.range.startDate`: Start Date (date)
- `value[].recurrence.range.endDate`: End Date (date)
- `value[].recurrence.range.recurrenceTimeZone`: Time Zone
- `value[].recurrence.range.numberOfOccurrences`: Number of Occurrences (number)
- `value[].categories`: Categories
- `value[].importance`: Importance
- `value[].sensitivity`: Sensitivity
- `value[].showAs`: Show As
- `value[].isReminderOn`: Reminder On (boolean)
- `value[].reminderMinutesBeforeStart`: Reminder Minutes Before Start (number)
- `value[].hasAttachments`: Has Attachments (boolean)
- `value[].allowNewTimeProposals`: Allows New Time Proposals (boolean)
- `value[].hideAttendees`: Attendees Hidden (boolean)
- `value[].isOnlineMeeting`: Online Meeting (boolean)
- `value[].onlineMeetingProvider`: Online Meeting Provider
- `value[].onlineMeetingUrl`: Online Meeting URL (url)
- `value[].onlineMeeting`: Online Meeting Details
- `value[].onlineMeeting.joinUrl`: Join URL (url)
- `value[].webLink`: Outlook Link (url)
- `value[].iCalUId`: iCalendar UID
- `value[].uid`: UID
- `value[].transactionId`: Transaction ID
- `value[].changeKey`: Change Key
- `value[].['@odata.etag']`: ETag
- `value[].createdDateTime`: Created At (datetime)
- `value[].lastModifiedDateTime`: Last Modified At (datetime)
- `['@odata.nextLink']`: Next Page URL (url)

### `microsoft_outlook_calendar_get_event_calendar`

**Get Event Calendar.** Gets the calendar that holds an event, given the event ID from List Events, Get Calendar View or Create Event. Use it to find which calendar an event lives in, e.g. before deciding whether it is on a shared calendar. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |

Output fields:

- `id`: Calendar ID
- `name`: Name
- `color`: Color
- `hexColor`: Hex Color
- `isDefaultCalendar`: Default Calendar (boolean)
- `owner`: Owner
- `owner.name`: Name
- `owner.address`: Email (email)
- `canEdit`: Can Edit (boolean)
- `canShare`: Can Share (boolean)
- `canViewPrivateItems`: Can View Private Items (boolean)
- `isRemovable`: Removable (boolean)
- `isTallyingResponses`: Tallies Responses (boolean)
- `allowedOnlineMeetingProviders`: Allowed Online Meeting Providers
- `defaultOnlineMeetingProvider`: Default Online Meeting Provider
- `groupClassId`: Calendar Group Class ID
- `changeKey`: Change Key

### `microsoft_outlook_calendar_get_event`

**Get Event.** Gets one event in the signed-in user's mailbox by its ID (from List Events, Get Calendar View or Create Event), with subject, start, end, attendees, location, body and recurrence. Event IDs are mailbox-wide, so no calendar ID is needed. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |
| `select` | string | no |  | Select. Comma-separated event properties to return, e.g. "subject,start,end,attendees". Leave empty for all properties. |
| `timeZone` | string | no |  | Output Time Zone. Time zone for the start and end times in the response, e.g. "Pacific Standard Time" or "Europe/London" (see Get Supported Time Zones). Defaults to UTC. |

Output fields:

- `id`: Event ID
- `subject`: Subject
- `bodyPreview`: Body Preview
- `body`: Body
- `body.contentType`: Content Type
- `body.content`: Content (html)
- `start`: Start
- `start.dateTime`: Date and Time (datetime)
- `start.timeZone`: Time Zone
- `end`: End
- `end.dateTime`: Date and Time (datetime)
- `end.timeZone`: Time Zone
- `isAllDay`: All Day (boolean)
- `originalStartTimeZone`: Original Start Time Zone
- `originalEndTimeZone`: Original End Time Zone
- `location`: Location
- `location.displayName`: Name
- `location.locationType`: Location Type
- `location.address`: Address
- `location.coordinates`: Coordinates
- `locations`: Locations
- `locations[].displayName`: Name
- `locations[].locationType`: Location Type
- `locations[].address`: Address
- `locations[].coordinates`: Coordinates
- `locations[].uniqueId`: Unique ID
- `locations[].uniqueIdType`: Unique ID Type
- `organizer`: Organizer
- `organizer.emailAddress`: Email Address
- `organizer.emailAddress.name`: Name
- `organizer.emailAddress.address`: Email (email)
- `attendees`: Attendees
- `attendees[].type`: Type
- `attendees[].status`: Status
- `attendees[].status.response`: Response
- `attendees[].status.time`: Responded At (datetime)
- `attendees[].emailAddress`: Email Address
- `attendees[].emailAddress.name`: Name
- `attendees[].emailAddress.address`: Email (email)
- `responseStatus`: My Response
- `responseStatus.response`: Response
- `responseStatus.time`: Responded At (datetime)
- `responseRequested`: Response Requested (boolean)
- `isOrganizer`: I Am Organizer (boolean)
- `isCancelled`: Cancelled (boolean)
- `isDraft`: Draft (boolean)
- `type`: Event Type
- `seriesMasterId`: Series Master ID
- `occurrenceId`: Occurrence ID
- `recurrence`: Recurrence
- `recurrence.pattern`: Pattern
- `recurrence.pattern.type`: Type
- `recurrence.pattern.interval`: Interval (number)
- `recurrence.pattern.month`: Month (number)
- `recurrence.pattern.dayOfMonth`: Day of Month (number)
- `recurrence.pattern.daysOfWeek`: Days of Week
- `recurrence.pattern.firstDayOfWeek`: First Day of Week
- `recurrence.pattern.index`: Week Index
- `recurrence.range`: Range
- `recurrence.range.type`: Type
- `recurrence.range.startDate`: Start Date (date)
- `recurrence.range.endDate`: End Date (date)
- `recurrence.range.recurrenceTimeZone`: Time Zone
- `recurrence.range.numberOfOccurrences`: Number of Occurrences (number)
- `categories`: Categories
- `importance`: Importance
- `sensitivity`: Sensitivity
- `showAs`: Show As
- `isReminderOn`: Reminder On (boolean)
- `reminderMinutesBeforeStart`: Reminder Minutes Before Start (number)
- `hasAttachments`: Has Attachments (boolean)
- `allowNewTimeProposals`: Allows New Time Proposals (boolean)
- `hideAttendees`: Attendees Hidden (boolean)
- `isOnlineMeeting`: Online Meeting (boolean)
- `onlineMeetingProvider`: Online Meeting Provider
- `onlineMeetingUrl`: Online Meeting URL (url)
- `onlineMeeting`: Online Meeting Details
- `onlineMeeting.joinUrl`: Join URL (url)
- `webLink`: Outlook Link (url)
- `iCalUId`: iCalendar UID
- `uid`: UID
- `transactionId`: Transaction ID
- `changeKey`: Change Key
- `['@odata.etag']`: ETag
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)

### `microsoft_outlook_calendar_list_event_instances`

**List Event Instances.** Lists the occurrences and exceptions of one recurring series between Start and End. Event ID is the series master ID (an event with type "seriesMaster" from List Events, or the seriesMasterId of an occurrence from Get Calendar View). Returns @odata.nextLink when more pages exist; pass it as Page URL. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Series master event ID, from List Events (type "seriesMaster") or the seriesMasterId of an occurrence from Get Calendar View. |
| `startDateTime` | string | yes |  | Start. Start of the range as ISO 8601, e.g. "2026-11-01T00:00:00Z". Without an offset it is read as UTC. |
| `endDateTime` | string | yes |  | End. End of the range as ISO 8601, e.g. "2026-12-01T00:00:00Z". Without an offset it is read as UTC. |
| `limit` | number | no |  | Limit. Maximum number of items to return in this page (1-1000). Defaults to 50. |
| `pageUrl` | string | no |  | Page URL. The @odata.nextLink from a previous call of this action, to fetch the next page. When set, the other filters are ignored because the link already carries them. |
| `timeZone` | string | no |  | Output Time Zone. Time zone for the start and end times in the response, e.g. "Pacific Standard Time" or "Europe/London" (see Get Supported Time Zones). Defaults to UTC. |

Output fields:

- `value`: Occurrences
- `value[].id`: Event ID
- `value[].subject`: Subject
- `value[].bodyPreview`: Body Preview
- `value[].body`: Body
- `value[].body.contentType`: Content Type
- `value[].body.content`: Content (html)
- `value[].start`: Start
- `value[].start.dateTime`: Date and Time (datetime)
- `value[].start.timeZone`: Time Zone
- `value[].end`: End
- `value[].end.dateTime`: Date and Time (datetime)
- `value[].end.timeZone`: Time Zone
- `value[].isAllDay`: All Day (boolean)
- `value[].originalStartTimeZone`: Original Start Time Zone
- `value[].originalEndTimeZone`: Original End Time Zone
- `value[].location`: Location
- `value[].location.displayName`: Name
- `value[].location.locationType`: Location Type
- `value[].location.address`: Address
- `value[].location.coordinates`: Coordinates
- `value[].locations`: Locations
- `value[].organizer`: Organizer
- `value[].organizer.emailAddress`: Email Address
- `value[].organizer.emailAddress.name`: Name
- `value[].organizer.emailAddress.address`: Email (email)
- `value[].attendees`: Attendees
- `value[].responseStatus`: My Response
- `value[].responseStatus.response`: Response
- `value[].responseStatus.time`: Responded At (datetime)
- `value[].responseRequested`: Response Requested (boolean)
- `value[].isOrganizer`: I Am Organizer (boolean)
- `value[].isCancelled`: Cancelled (boolean)
- `value[].isDraft`: Draft (boolean)
- `value[].type`: Event Type
- `value[].seriesMasterId`: Series Master ID
- `value[].occurrenceId`: Occurrence ID
- `value[].recurrence`: Recurrence
- `value[].recurrence.pattern`: Pattern
- `value[].recurrence.pattern.type`: Type
- `value[].recurrence.pattern.interval`: Interval (number)
- `value[].recurrence.pattern.month`: Month (number)
- `value[].recurrence.pattern.dayOfMonth`: Day of Month (number)
- `value[].recurrence.pattern.daysOfWeek`: Days of Week
- `value[].recurrence.pattern.firstDayOfWeek`: First Day of Week
- `value[].recurrence.pattern.index`: Week Index
- `value[].recurrence.range`: Range
- `value[].recurrence.range.type`: Type
- `value[].recurrence.range.startDate`: Start Date (date)
- `value[].recurrence.range.endDate`: End Date (date)
- `value[].recurrence.range.recurrenceTimeZone`: Time Zone
- `value[].recurrence.range.numberOfOccurrences`: Number of Occurrences (number)
- `value[].categories`: Categories
- `value[].importance`: Importance
- `value[].sensitivity`: Sensitivity
- `value[].showAs`: Show As
- `value[].isReminderOn`: Reminder On (boolean)
- `value[].reminderMinutesBeforeStart`: Reminder Minutes Before Start (number)
- `value[].hasAttachments`: Has Attachments (boolean)
- `value[].allowNewTimeProposals`: Allows New Time Proposals (boolean)
- `value[].hideAttendees`: Attendees Hidden (boolean)
- `value[].isOnlineMeeting`: Online Meeting (boolean)
- `value[].onlineMeetingProvider`: Online Meeting Provider
- `value[].onlineMeetingUrl`: Online Meeting URL (url)
- `value[].onlineMeeting`: Online Meeting Details
- `value[].onlineMeeting.joinUrl`: Join URL (url)
- `value[].webLink`: Outlook Link (url)
- `value[].iCalUId`: iCalendar UID
- `value[].uid`: UID
- `value[].transactionId`: Transaction ID
- `value[].changeKey`: Change Key
- `value[].['@odata.etag']`: ETag
- `value[].createdDateTime`: Created At (datetime)
- `value[].lastModifiedDateTime`: Last Modified At (datetime)
- `['@odata.nextLink']`: Next Page URL (url)

### `microsoft_outlook_calendar_list_events`

**List Events.** Lists event records (single events and recurring series masters, not expanded occurrences) across the signed-in user's default calendar, or in one calendar when Calendar ID is set. Narrow with an OData $filter and sort with $orderby; use Get Calendar View instead to get every occurrence inside a date range. Returns @odata.nextLink when more pages exist; pass it as Page URL together with the same Output Time Zone, because the link does not carry it. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarId` | string | no |  | Calendar ID. Calendar ID, from List Calendars. Leave empty for the user's default calendar. |
| `filter` | string | no |  | Filter. OData $filter expression, e.g. "start/dateTime ge '2026-11-01T00:00:00'" or "contains(subject,'review')". Dates in the filter are read in the Output Time Zone when it is set, else in UTC. |
| `orderBy` | string | no |  | Order By. OData $orderby expression, e.g. "start/dateTime desc". |
| `select` | string | no |  | Select. Comma-separated event properties to return, e.g. "subject,start,end,organizer". Leave empty for all properties. |
| `limit` | number | no |  | Limit. Maximum number of items to return in this page (1-1000). Defaults to 50. |
| `pageUrl` | string | no |  | Page URL. The @odata.nextLink from a previous call of this action, to fetch the next page. When set, the other filters are ignored because the link already carries them. |
| `timeZone` | string | no |  | Output Time Zone. Time zone for the start and end times in the response, e.g. "Pacific Standard Time" or "Europe/London" (see Get Supported Time Zones). Defaults to UTC. |

Output fields:

- `value`: Events
- `value[].id`: Event ID
- `value[].subject`: Subject
- `value[].bodyPreview`: Body Preview
- `value[].body`: Body
- `value[].body.contentType`: Content Type
- `value[].body.content`: Content (html)
- `value[].start`: Start
- `value[].start.dateTime`: Date and Time (datetime)
- `value[].start.timeZone`: Time Zone
- `value[].end`: End
- `value[].end.dateTime`: Date and Time (datetime)
- `value[].end.timeZone`: Time Zone
- `value[].isAllDay`: All Day (boolean)
- `value[].originalStartTimeZone`: Original Start Time Zone
- `value[].originalEndTimeZone`: Original End Time Zone
- `value[].location`: Location
- `value[].location.displayName`: Name
- `value[].location.locationType`: Location Type
- `value[].location.address`: Address
- `value[].location.coordinates`: Coordinates
- `value[].locations`: Locations
- `value[].locations[].displayName`: Name
- `value[].locations[].locationType`: Location Type
- `value[].locations[].address`: Address
- `value[].locations[].coordinates`: Coordinates
- `value[].locations[].uniqueId`: Unique ID
- `value[].locations[].uniqueIdType`: Unique ID Type
- `value[].organizer`: Organizer
- `value[].organizer.emailAddress`: Email Address
- `value[].organizer.emailAddress.name`: Name
- `value[].organizer.emailAddress.address`: Email (email)
- `value[].attendees`: Attendees
- `value[].attendees[].type`: Type
- `value[].attendees[].status`: Status
- `value[].attendees[].status.response`: Response
- `value[].attendees[].status.time`: Responded At (datetime)
- `value[].attendees[].emailAddress`: Email Address
- `value[].attendees[].emailAddress.name`: Name
- `value[].attendees[].emailAddress.address`: Email (email)
- `value[].responseStatus`: My Response
- `value[].responseStatus.response`: Response
- `value[].responseStatus.time`: Responded At (datetime)
- `value[].responseRequested`: Response Requested (boolean)
- `value[].isOrganizer`: I Am Organizer (boolean)
- `value[].isCancelled`: Cancelled (boolean)
- `value[].isDraft`: Draft (boolean)
- `value[].type`: Event Type
- `value[].seriesMasterId`: Series Master ID
- `value[].occurrenceId`: Occurrence ID
- `value[].recurrence`: Recurrence
- `value[].recurrence.pattern`: Pattern
- `value[].recurrence.pattern.type`: Type
- `value[].recurrence.pattern.interval`: Interval (number)
- `value[].recurrence.pattern.month`: Month (number)
- `value[].recurrence.pattern.dayOfMonth`: Day of Month (number)
- `value[].recurrence.pattern.daysOfWeek`: Days of Week
- `value[].recurrence.pattern.firstDayOfWeek`: First Day of Week
- `value[].recurrence.pattern.index`: Week Index
- `value[].recurrence.range`: Range
- `value[].recurrence.range.type`: Type
- `value[].recurrence.range.startDate`: Start Date (date)
- `value[].recurrence.range.endDate`: End Date (date)
- `value[].recurrence.range.recurrenceTimeZone`: Time Zone
- `value[].recurrence.range.numberOfOccurrences`: Number of Occurrences (number)
- `value[].categories`: Categories
- `value[].importance`: Importance
- `value[].sensitivity`: Sensitivity
- `value[].showAs`: Show As
- `value[].isReminderOn`: Reminder On (boolean)
- `value[].reminderMinutesBeforeStart`: Reminder Minutes Before Start (number)
- `value[].hasAttachments`: Has Attachments (boolean)
- `value[].allowNewTimeProposals`: Allows New Time Proposals (boolean)
- `value[].hideAttendees`: Attendees Hidden (boolean)
- `value[].isOnlineMeeting`: Online Meeting (boolean)
- `value[].onlineMeetingProvider`: Online Meeting Provider
- `value[].onlineMeetingUrl`: Online Meeting URL (url)
- `value[].onlineMeeting`: Online Meeting Details
- `value[].onlineMeeting.joinUrl`: Join URL (url)
- `value[].webLink`: Outlook Link (url)
- `value[].iCalUId`: iCalendar UID
- `value[].uid`: UID
- `value[].transactionId`: Transaction ID
- `value[].changeKey`: Change Key
- `value[].['@odata.etag']`: ETag
- `value[].createdDateTime`: Created At (datetime)
- `value[].lastModifiedDateTime`: Last Modified At (datetime)
- `['@odata.nextLink']`: Next Page URL (url)

### `microsoft_outlook_calendar_permanently_delete_event`

**Permanently Delete Event.** Permanently deletes an event by its ID (from List Events, Get Calendar View or Create Event); unlike Delete Event it skips Deleted Items and cannot be undone. If the signed-in user organizes a meeting with attendees, they receive a cancellation. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |

Output fields:

- `success`: Success (boolean)

### `microsoft_outlook_calendar_update_event`

**Update Event.** Changes only the fields that are set on an event, by its ID from List Events, Get Calendar View or Create Event; use Clear Fields to empty body, location, attendees, categories or recurrence. Attendees replaces the whole list, and when the signed-in user organizes the meeting, attendees receive an updated invitation. Updating a series master changes every occurrence. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |
| `subject` | string | no |  | Subject. |
| `start` | string | no |  | Start. Start as a local date-time without offset, e.g. "2026-11-01T09:00:00", read in Time Zone. For an all-day event use midnight. |
| `end` | string | no |  | End. End as a local date-time without offset, e.g. "2026-11-01T10:00:00", read in Time Zone. For an all-day event use midnight of the following day. |
| `timeZone` | string | no |  | Time Zone. Time zone of Start and End, used only when one of them is set; IANA or Windows name, e.g. "Europe/London" or "Pacific Standard Time" (see Get Supported Time Zones). Defaults to UTC. |
| `bodyContent` | string | no |  | Body. Event description. |
| `bodyContentType` | string | no |  | Body Type. Format of Body. Defaults to text. One of `"text"`, `"html"`. |
| `location` | string | no |  | Location. Location display name, e.g. a room or address. |
| `attendees` | array | no |  | Attendees. Replaces the whole attendee list; added attendees get an invitation, removed ones a cancellation. Use Clear Fields to remove all attendees. Each item: { `email`, `name`?, `type`? }. |
| `isAllDay` | string | no |  | All Day. Whether the event lasts whole days. Start and End must then be midnight in Time Zone. One of `"true"`, `"false"`. |
| `isOnlineMeeting` | string | no |  | Online Meeting. Whether to add an online meeting link using the mailbox's default provider, e.g. Teams. One of `"true"`, `"false"`. |
| `showAs` | string | no |  | Show As. Free/busy status shown for the event. Defaults to busy. One of `"free"`, `"tentative"`, `"busy"`, `"oof"`, `"workingElsewhere"`, `"unknown"`. |
| `importance` | string | no |  | Importance. One of `"low"`, `"normal"`, `"high"`. |
| `sensitivity` | string | no |  | Sensitivity. One of `"normal"`, `"personal"`, `"private"`, `"confidential"`. |
| `categories` | array | no |  | Categories. Category names, e.g. "Red category". |
| `isReminderOn` | string | no |  | Reminder On. One of `"true"`, `"false"`. |
| `reminderMinutesBeforeStart` | number | no |  | Reminder Minutes Before Start. |
| `allowNewTimeProposals` | string | no |  | Allow New Time Proposals. Whether attendees may propose another time. Defaults to true. One of `"true"`, `"false"`. |
| `recurrence` | JSON | no |  | Recurrence. Graph patternedRecurrence object, e.g. {"pattern":{"type":"weekly","interval":1,"daysOfWeek":["monday"]},"range":{"type":"endDate","startDate":"2026-11-02","endDate":"2026-12-28"}}. Use Clear Fields to stop the recurrence. |
| `clearFields` | array | no |  | Clear Fields. Fields to empty. A field listed here cannot also be given a value. One of `"body"`, `"location"`, `"attendees"`, `"categories"`, `"recurrence"`. |

Output fields:

- `id`: Event ID
- `subject`: Subject
- `bodyPreview`: Body Preview
- `body`: Body
- `body.contentType`: Content Type
- `body.content`: Content (html)
- `start`: Start
- `start.dateTime`: Date and Time (datetime)
- `start.timeZone`: Time Zone
- `end`: End
- `end.dateTime`: Date and Time (datetime)
- `end.timeZone`: Time Zone
- `isAllDay`: All Day (boolean)
- `originalStartTimeZone`: Original Start Time Zone
- `originalEndTimeZone`: Original End Time Zone
- `location`: Location
- `location.displayName`: Name
- `location.locationType`: Location Type
- `location.address`: Address
- `location.coordinates`: Coordinates
- `locations`: Locations
- `locations[].displayName`: Name
- `locations[].locationType`: Location Type
- `locations[].address`: Address
- `locations[].coordinates`: Coordinates
- `locations[].uniqueId`: Unique ID
- `locations[].uniqueIdType`: Unique ID Type
- `organizer`: Organizer
- `organizer.emailAddress`: Email Address
- `organizer.emailAddress.name`: Name
- `organizer.emailAddress.address`: Email (email)
- `attendees`: Attendees
- `attendees[].type`: Type
- `attendees[].status`: Status
- `attendees[].status.response`: Response
- `attendees[].status.time`: Responded At (datetime)
- `attendees[].emailAddress`: Email Address
- `attendees[].emailAddress.name`: Name
- `attendees[].emailAddress.address`: Email (email)
- `responseStatus`: My Response
- `responseStatus.response`: Response
- `responseStatus.time`: Responded At (datetime)
- `responseRequested`: Response Requested (boolean)
- `isOrganizer`: I Am Organizer (boolean)
- `isCancelled`: Cancelled (boolean)
- `isDraft`: Draft (boolean)
- `type`: Event Type
- `seriesMasterId`: Series Master ID
- `occurrenceId`: Occurrence ID
- `recurrence`: Recurrence
- `recurrence.pattern`: Pattern
- `recurrence.pattern.type`: Type
- `recurrence.pattern.interval`: Interval (number)
- `recurrence.pattern.month`: Month (number)
- `recurrence.pattern.dayOfMonth`: Day of Month (number)
- `recurrence.pattern.daysOfWeek`: Days of Week
- `recurrence.pattern.firstDayOfWeek`: First Day of Week
- `recurrence.pattern.index`: Week Index
- `recurrence.range`: Range
- `recurrence.range.type`: Type
- `recurrence.range.startDate`: Start Date (date)
- `recurrence.range.endDate`: End Date (date)
- `recurrence.range.recurrenceTimeZone`: Time Zone
- `recurrence.range.numberOfOccurrences`: Number of Occurrences (number)
- `categories`: Categories
- `importance`: Importance
- `sensitivity`: Sensitivity
- `showAs`: Show As
- `isReminderOn`: Reminder On (boolean)
- `reminderMinutesBeforeStart`: Reminder Minutes Before Start (number)
- `hasAttachments`: Has Attachments (boolean)
- `allowNewTimeProposals`: Allows New Time Proposals (boolean)
- `hideAttendees`: Attendees Hidden (boolean)
- `isOnlineMeeting`: Online Meeting (boolean)
- `onlineMeetingProvider`: Online Meeting Provider
- `onlineMeetingUrl`: Online Meeting URL (url)
- `onlineMeeting`: Online Meeting Details
- `onlineMeeting.joinUrl`: Join URL (url)
- `webLink`: Outlook Link (url)
- `iCalUId`: iCalendar UID
- `uid`: UID
- `transactionId`: Transaction ID
- `changeKey`: Change Key
- `['@odata.etag']`: ETag
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)

### `microsoft_outlook_calendar_create_event_extension`

**Create Event Extension.** Creates an open extension on an event that stores custom key-value data under a unique extensionName in reverse-DNS form (e.g. "Com.Contoso.Referral"). If the event already has an extension with that name, its data is replaced, so read it first with Get Event Extension when it must be kept. The event ID comes from List Events or Create Event. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |
| `extensionName` | string | yes |  | Extension Name. Unique name for the extension in reverse-DNS form, e.g. "Com.Contoso.Referral". |
| `customData` | JSON | yes |  | Custom Data. JSON object of the custom properties to store, e.g. {"companyName": "Contoso", "dealValue": 500}. Values must be primitives or arrays of primitives. |

Output fields:

- `id`: Extension ID
- `extensionName`: Extension Name

### `microsoft_outlook_calendar_delete_event_extension`

**Delete Event Extension.** Permanently deletes one open extension and all its custom data from an event; it cannot be recovered. The extension is identified by its extensionName or ID, from Create Event Extension. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |
| `extensionId` | string | yes |  | Extension Name or ID. The extensionName (e.g. "Com.Contoso.Referral") or the extension ID, from Create Event Extension. |

Output fields:

- `success`: Success (boolean)

### `microsoft_outlook_calendar_get_event_extension`

**Get Event Extension.** Gets one open extension on an event with its custom data. The extension is identified by its extensionName (e.g. "Com.Contoso.Referral") or its ID, from Create Event Extension. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |
| `extensionId` | string | yes |  | Extension Name or ID. The extensionName (e.g. "Com.Contoso.Referral") or the extension ID, from Create Event Extension. |

Output fields:

- `id`: Extension ID
- `extensionName`: Extension Name

### `microsoft_outlook_calendar_update_event_extension`

**Update Event Extension.** Updates an open extension on an event: each given property is changed or added, and properties not given keep their values; null values are not accepted, so a property cannot be removed. If the event has no extension with that name, one is created. The extension name comes from Create Event Extension. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |
| `extensionName` | string | yes |  | Extension Name. The extensionName of the extension to update (e.g. "Com.Contoso.Referral"), from Create Event Extension. |
| `customData` | JSON | yes |  | Custom Data. JSON object of the custom properties to change or add, e.g. {"dealValue": 600}. Values must be primitives or arrays of primitives. |

Output fields:

- `id`: Extension ID
- `extensionName`: Extension Name

### `microsoft_outlook_calendar_dismiss_reminder`

**Dismiss Reminder.** Dismisses the reminder of an event in the signed-in user's calendar so it stops firing. Takes the event ID from List Reminders, List Events or Get Calendar View; use Snooze Reminder to postpone it instead. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |

Output fields:

- `success`: Success (boolean)

### `microsoft_outlook_calendar_list_reminders`

**List Reminders.** Lists the reminders of events in the signed-in user's calendar between a start and end time, each with its event ID, subject, start, end and fire time. Use the event ID with Snooze Reminder or Dismiss Reminder. Start and end are read in the Output Time Zone when it is set, else in UTC. Returns every reminder in the window in one response, so keep the window narrow. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDateTime` | string | yes |  | Start Date Time. Start of the window, ISO 8601, e.g. "2026-11-03T00:00:00". |
| `endDateTime` | string | yes |  | End Date Time. End of the window, ISO 8601, e.g. "2026-11-10T00:00:00". |
| `timeZone` | string | no |  | Output Time Zone. Time zone for the start and end times in the response, e.g. "Pacific Standard Time" or "Europe/London" (see Get Supported Time Zones). Defaults to UTC. |

Output fields:

- `value`: Reminders
- `value[].eventId`: Event ID
- `value[].eventSubject`: Event Subject
- `value[].eventStartTime`: Event Start
- `value[].eventStartTime.dateTime`: Date and Time (datetime)
- `value[].eventStartTime.timeZone`: Time Zone
- `value[].eventEndTime`: Event End
- `value[].eventEndTime.dateTime`: Date and Time (datetime)
- `value[].eventEndTime.timeZone`: Time Zone
- `value[].eventLocation`: Event Location
- `value[].eventLocation.displayName`: Name
- `value[].eventLocation.locationType`: Location Type
- `value[].eventLocation.address`: Address
- `value[].eventLocation.coordinates`: Coordinates
- `value[].reminderFireTime`: Reminder Time
- `value[].reminderFireTime.dateTime`: Date and Time (datetime)
- `value[].reminderFireTime.timeZone`: Time Zone
- `value[].eventWebLink`: Event Outlook Link (url)
- `value[].changeKey`: Change Key

### `microsoft_outlook_calendar_snooze_reminder`

**Snooze Reminder.** Postpones the reminder of an event in the signed-in user's calendar until the given time. The new time must be later than the current reminder time; an earlier one is accepted but ignored. Takes the event ID from List Reminders, List Events or Get Calendar View; use Dismiss Reminder to stop it instead. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |
| `newReminderTime` | string | yes |  | New Reminder Time. When the reminder should fire again, ISO 8601 without offset, e.g. "2026-11-03T14:45:00". |
| `timeZone` | string | no |  | Time Zone. Time zone of New Reminder Time, IANA or Windows name (see Get Supported Time Zones). Defaults to UTC. |

Output fields:

- `success`: Success (boolean)

### `microsoft_outlook_calendar_accept_event`

**Accept Event.** Accepts a meeting the signed-in user was invited to, optionally with a comment, and by default notifies the organizer; Send Response must stay on when a Comment is given. Takes the event ID from List Events or Get Calendar View; use Tentatively Accept Event or Decline Event for the other answers. Repeating it re-sends the response. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |
| `comment` | string | no |  | Comment. Text included in the response to the organizer. |
| `sendResponse` | string | no |  | Send Response. Whether to send the response to the organizer. Defaults to true. Must stay true when proposing a new time. One of `"true"`, `"false"`. |

Output fields:

- `success`: Success (boolean)

### `microsoft_outlook_calendar_cancel_event`

**Cancel Event.** Cancels a meeting the signed-in user organizes, sends a cancellation with the optional comment to every attendee, and removes the event. Only the organizer can cancel; an attendee uses Decline Event. Delete Event also sends the attendees a cancellation, but without a comment. Takes the event ID from List Events or Get Calendar View. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |
| `comment` | string | no |  | Comment. Message sent to the attendees with the cancellation. |

Output fields:

- `success`: Success (boolean)

### `microsoft_outlook_calendar_decline_event`

**Decline Event.** Declines a meeting the signed-in user was invited to, optionally with a comment and a proposed new time, and by default notifies the organizer (Send Response must stay on when a Comment is given); the event then moves to Deleted Items. Takes the event ID from List Events or Get Calendar View. Proposed New Start and End go together, only work when the organizer allows new time proposals, and need Send Response left on; a repeat may fail once the event is removed. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |
| `comment` | string | no |  | Comment. Text included in the response to the organizer. |
| `sendResponse` | string | no |  | Send Response. Whether to send the response to the organizer. Defaults to true. Must stay true when proposing a new time. One of `"true"`, `"false"`. |
| `proposedStart` | string | no |  | Proposed New Start. Start of the alternative time to propose, ISO 8601 without offset, e.g. "2026-11-03T15:00:00". Requires Proposed New End. |
| `proposedEnd` | string | no |  | Proposed New End. End of the alternative time to propose, ISO 8601 without offset, e.g. "2026-11-03T16:00:00". Requires Proposed New Start. |
| `proposedTimeZone` | string | no |  | Proposed Time Zone. Time zone of the proposed start and end, IANA or Windows name (see Get Supported Time Zones). Defaults to UTC. |

Output fields:

- `success`: Success (boolean)

### `microsoft_outlook_calendar_forward_event`

**Forward Event.** Forwards a meeting request to the given email addresses with an optional comment; an attendee forwarding notifies the organizer, who decides whether to add the new recipients. Takes the event ID from List Events or Get Calendar View. Each call sends a new message. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |
| `toRecipients` | array | yes |  | To Recipients. Email addresses to forward the meeting request to. |
| `comment` | string | no |  | Comment. Message included with the forwarded request. |

Output fields:

- `success`: Success (boolean)

### `microsoft_outlook_calendar_tentatively_accept_event`

**Tentatively Accept Event.** Tentatively accepts a meeting the signed-in user was invited to, optionally with a comment and a proposed new time, and by default notifies the organizer; Send Response must stay on when a Comment is given. Takes the event ID from List Events or Get Calendar View; use Accept Event or Decline Event for the other answers. Proposed New Start and End go together, only work when the organizer allows new time proposals, and need Send Response left on; repeating the call re-sends the response. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. Event ID, from List Events, Get Calendar View or Create Event. |
| `comment` | string | no |  | Comment. Text included in the response to the organizer. |
| `sendResponse` | string | no |  | Send Response. Whether to send the response to the organizer. Defaults to true. Must stay true when proposing a new time. One of `"true"`, `"false"`. |
| `proposedStart` | string | no |  | Proposed New Start. Start of the alternative time to propose, ISO 8601 without offset, e.g. "2026-11-03T15:00:00". Requires Proposed New End. |
| `proposedEnd` | string | no |  | Proposed New End. End of the alternative time to propose, ISO 8601 without offset, e.g. "2026-11-03T16:00:00". Requires Proposed New Start. |
| `proposedTimeZone` | string | no |  | Proposed Time Zone. Time zone of the proposed start and end, IANA or Windows name (see Get Supported Time Zones). Defaults to UTC. |

Output fields:

- `success`: Success (boolean)

### `microsoft_outlook_calendar_get_schedule`

**Get Schedule.** Gets the free/busy schedule of one or more users, distribution lists or rooms for a time window, with their busy items, availability view and working hours. Use it to check availability before Create Event. Works only for work or school accounts, not personal Microsoft accounts. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schedules` | array | yes |  | Email Addresses. Email addresses of the users, distribution lists or resources to get availability for. |
| `startTime` | string | yes |  | Start Time. Start of the window, as a local date-time without offset, e.g. "2026-03-15T09:00:00". |
| `endTime` | string | yes |  | End Time. End of the window, as a local date-time without offset, e.g. "2026-03-15T18:00:00". |
| `timeZone` | string | no |  | Time Zone. Time zone of Start Time and End Time, e.g. "Pacific Standard Time" or "Europe/London" (see Get Supported Time Zones). Defaults to UTC. |
| `availabilityViewInterval` | number | no |  | Availability View Interval. Length in minutes of each slot in the availability view (5-1440). Defaults to 30. |

Output fields:

- `value`: Schedules
- `value[].scheduleId`: Email (email)
- `value[].availabilityView`: Availability View
- `value[].scheduleItems`: Busy Items
- `value[].workingHours`: Working Hours
- `value[].workingHours.daysOfWeek`: Days of Week
- `value[].workingHours.startTime`: Start Time
- `value[].workingHours.endTime`: End Time
- `value[].workingHours.timeZone`: Time Zone
- `value[].workingHours.timeZone.name`: Name

### `microsoft_outlook_calendar_get_supported_time_zones`

**Get Supported Time Zones.** Lists the time zones the signed-in user's mailbox supports, each with its alias and display name. Use an alias as the time zone of event and schedule actions; pick the standard to get Windows names or IANA names. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timeZoneStandard` | string | no |  | Time Zone Standard. Naming standard for the returned aliases: windows (e.g. "Pacific Standard Time") or iana (e.g. "America/Los_Angeles"). Defaults to windows. One of `"windows"`, `"iana"`. |

Output fields:

- `value`: Time Zones
- `value[].alias`: Time Zone ID
- `value[].displayName`: Display Name

### `microsoft_outlook_calendar_create_calendar_permission`

**Create Calendar Permission.** Shares the signed-in user's calendar with another person (or makes them a delegate) at the given role, giving them access to its events. Calendar ID comes from List Calendars or Get Calendar; check which roles the person can get with Get Allowed Sharing Roles first. Delegate roles work only for people inside the same organization. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarId` | string | yes |  | Calendar ID. Calendar ID, from List Calendars or List Calendars in Group. |
| `emailAddress` | string | yes |  | Email Address. Email address of the person to share the calendar with. |
| `name` | string | no |  | Name. Display name of the person. |
| `role` | string | yes |  | Role. Permission level. One of: none, freeBusyRead, limitedRead, read, write, delegateWithoutPrivateEventAccess, delegateWithPrivateEventAccess, custom. One of `"none"`, `"freeBusyRead"`, `"limitedRead"`, `"read"`, `"write"`, `"delegateWithoutPrivateEventAccess"`, `"delegateWithPrivateEventAccess"`, `"custom"`. |
| `isInsideOrganization` | string | no |  | Is Inside Organization. Whether the person is in the same organization as the calendar owner. One of `"true"`, `"false"`. |
| `isRemovable` | string | no |  | Is Removable. Whether the person can later be removed from the calendar's recipients. One of `"true"`, `"false"`. |

Output fields:

- `id`: Permission ID
- `emailAddress`: Shared With
- `emailAddress.name`: Name
- `emailAddress.address`: Email (email)
- `role`: Role
- `allowedRoles`: Allowed Roles
- `isInsideOrganization`: Inside Organization (boolean)
- `isRemovable`: Removable (boolean)

### `microsoft_outlook_calendar_delete_calendar_permission`

**Delete Calendar Permission.** Removes a share recipient or delegate from a calendar, revoking their access at once; it can't be undone except by sharing again with Create Calendar Permission. Calendar ID comes from List Calendars or Get Calendar; Permission ID from List Calendar Permissions (permissions with isRemovable false, such as My Organization, can't be removed). Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarId` | string | yes |  | Calendar ID. Calendar ID, from List Calendars or List Calendars in Group. |
| `permissionId` | string | yes |  | Permission ID. Calendar permission ID, from List Calendar Permissions. |

Output fields:

- `success`: Success (boolean)

### `microsoft_outlook_calendar_get_allowed_sharing_roles`

**Get Allowed Sharing Roles.** Lists the permission roles a calendar can be shared with or delegated to the given person at, before calling Create Calendar Permission. Calendar ID comes from List Calendars or Get Calendar. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarId` | string | yes |  | Calendar ID. Calendar ID, from List Calendars or List Calendars in Group. |
| `user` | string | yes |  | User Email. Email address of the person to check. |

Output fields:

- `value`: Allowed Roles

### `microsoft_outlook_calendar_get_calendar_permission`

**Get Calendar Permission.** Gets one permission on a calendar: the recipient or delegate, their role, the roles they could be given and whether they can be removed. Calendar ID comes from List Calendars or Get Calendar; Permission ID from List Calendar Permissions. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarId` | string | yes |  | Calendar ID. Calendar ID, from List Calendars or List Calendars in Group. |
| `permissionId` | string | yes |  | Permission ID. Calendar permission ID, from List Calendar Permissions. |

Output fields:

- `id`: Permission ID
- `emailAddress`: Shared With
- `emailAddress.name`: Name
- `emailAddress.address`: Email (email)
- `role`: Role
- `allowedRoles`: Allowed Roles
- `isInsideOrganization`: Inside Organization (boolean)
- `isRemovable`: Removable (boolean)

### `microsoft_outlook_calendar_list_calendar_permissions`

**List Calendar Permissions.** Lists the share recipients and delegates of a calendar, each with its permission ID, email address and role. Use it to find the permission ID that Get, Update and Delete Calendar Permission take; Calendar ID comes from List Calendars or Get Calendar. Returns @odata.nextLink when more pages exist; pass it as Page URL. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarId` | string | yes |  | Calendar ID. Calendar ID, from List Calendars or List Calendars in Group. |
| `limit` | number | no |  | Limit. Maximum number of items to return in this page (1-1000). Defaults to 50. |
| `pageUrl` | string | no |  | Page URL. The @odata.nextLink from a previous call of this action, to fetch the next page. When set, the other filters are ignored because the link already carries them. |

Output fields:

- `value`: Permissions

### `microsoft_outlook_calendar_update_calendar_permission`

**Update Calendar Permission.** Sets the role of an existing share recipient or delegate on a calendar; only the role can change. Calendar ID comes from List Calendars or Get Calendar; Permission ID from List Calendar Permissions, whose allowedRoles lists the roles this person can get. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `calendarId` | string | yes |  | Calendar ID. Calendar ID, from List Calendars or List Calendars in Group. |
| `permissionId` | string | yes |  | Permission ID. Calendar permission ID, from List Calendar Permissions. |
| `role` | string | yes |  | Role. Permission level. One of: none, freeBusyRead, limitedRead, read, write, delegateWithoutPrivateEventAccess, delegateWithPrivateEventAccess, custom. One of `"none"`, `"freeBusyRead"`, `"limitedRead"`, `"read"`, `"write"`, `"delegateWithoutPrivateEventAccess"`, `"delegateWithPrivateEventAccess"`, `"custom"`. |

Output fields:

- `id`: Permission ID
- `emailAddress`: Shared With
- `emailAddress.name`: Name
- `emailAddress.address`: Email (email)
- `role`: Role
- `allowedRoles`: Allowed Roles
- `isInsideOrganization`: Inside Organization (boolean)
- `isRemovable`: Removable (boolean)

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
