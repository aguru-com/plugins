# Zoho Bookings

Zoho Bookings is an appointment scheduling software for managing bookings, services, and customer appointments.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-zoho-bookings'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> Connect your Zoho Bookings account using OAuth2

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `location` | string | yes |  | Data Center. The data center location of your Zoho Bookings account. One of `"zoho.com"`, `"zoho.eu"`, `"zoho.in"`, `"zoho.com.au"`, `"zoho.jp"`, `"zoho.com.cn"`. |

## Actions

### `bookAppointment`

**Book Appointment.** Create a new appointment in a Zoho Bookings workspace for a given service, customer (name/email/phone), and start time. Assign the booking to exactly one of staff, resource, or group (the call fails if none is supplied). Not idempotent: each call books a separate appointment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspace_id` | string | yes |  | Workspace. Select the workspace for the appointment. A value the product loads from the provider, such as an id; write the value itself. |
| `service_id` | string | yes |  | Service. Select the service for which the appointment is booked. A value the product loads from the provider, such as an id; write the value itself. |
| `staff_id` | string | no |  | Staff. Select the staff member (use this OR resource_id OR group_id) A value the product loads from the provider, such as an id; write the value itself. |
| `resource_id` | string | no |  | Resource. Select the resource (use this OR staff_id OR group_id) A value the product loads from the provider, such as an id; write the value itself. |
| `group_id` | string | no |  | Group ID. The unique ID of the staff group for collective booking (use this OR staff_id OR resource_id) |
| `from_time` | ISO date-time string | yes |  | From Time. The starting time for the appointment (format: mm-dd-yyyy HH:mm:ss) |
| `to_time` | ISO date-time string | no |  | To Time. End time for resource booking (optional, format: dd-MMM-yyyy HH:mm:ss) |
| `timezone` | string | no |  | Timezone. The timezone for the appointment (optional) |
| `customer_name` | string | yes |  | Customer Name. Name of the customer. |
| `customer_email` | string | yes |  | Customer Email. Email address of the customer. |
| `customer_phone` | string | yes |  | Customer Phone. Phone number of the customer. |
| `notes` | string | no |  | Notes. Additional information about the appointment (optional) |
| `additional_fields` | JSON | no |  | Additional Fields. Additional customer details as JSON object (optional) |
| `cost_paid` | number | no |  | Cost Paid. Amount paid for the booking (optional) |

Output fields:

- `returnvalue`: Appointment
- `returnvalue.booking_id`: Booking ID
- `returnvalue.status`: Status
- `returnvalue.start_time`: Start Time
- `returnvalue.end_time`: End Time
- `returnvalue.iso_start_time`: Start Time (ISO) (datetime)
- `returnvalue.iso_end_time`: End Time (ISO) (datetime)
- `returnvalue.time_zone`: Time Zone
- `returnvalue.duration`: Duration
- `returnvalue.pre_buffer`: Pre Buffer (Minutes) (number)
- `returnvalue.post_buffer`: Post Buffer (Minutes) (number)
- `returnvalue.booking_type`: Booking Type
- `returnvalue.service_id`: Service ID
- `returnvalue.service_name`: Service Name
- `returnvalue.service_description`: Service Description
- `returnvalue.workspace_id`: Workspace ID
- `returnvalue.workspace_name`: Workspace Name
- `returnvalue.staff_id`: Staff ID
- `returnvalue.staff_name`: Staff Name
- `returnvalue.staff_designation`: Staff Designation
- `returnvalue.staff_email`: Staff Email (email)
- `returnvalue.staff_contact_number`: Staff Phone
- `returnvalue.customer_name`: Customer Name
- `returnvalue.customer_email`: Customer Email (email)
- `returnvalue.customer_contact_no`: Customer Phone
- `returnvalue.customer_more_info`: Customer Custom Fields
- `returnvalue.customer_booking_time_zone`: Customer Time Zone
- `returnvalue.customer_booking_start_time`: Customer Start Time
- `returnvalue.notes`: Notes
- `returnvalue.cost`: Cost
- `returnvalue.cost_paid`: Cost Paid
- `returnvalue.due`: Amount Due
- `returnvalue.currency`: Currency
- `returnvalue.payment_status`: Payment Status
- `returnvalue.summary_url`: Summary URL (url)
- `returnvalue.summary_embed_url`: Summary Embed URL (url)
- `returnvalue.booked_on`: Booked On (datetime)
- `returnvalue.last_updated_time`: Last Updated (datetime)
- `returnvalue.booked_ip_address`: Booked From IP
- `returnvalue.customer_notification`: Customer Notification
- `returnvalue.triggered_from`: Triggered From
- `returnvalue.triggered_by`: Triggered By (email)
- `status`: Status

### `rescheduleAppointment`

**Reschedule Appointment.** Move an existing Zoho Bookings appointment, identified by its booking ID, to a new start time and/or reassign it to a different staff member or group. Supply at least one of new start time, staff, or group. Use the from/to time range only to look up the booking ID to act on. Not idempotent: it mutates the booking each time, though repeating with the same target is effectively a no-op once applied. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `from_time` | ISO date-time string | yes |  | From Time. Start of the date range used to fetch existing bookings (to help you select the Booking ID to reschedule). Not sent to the reschedule API. Format: dd-MMM-yyyy HH:mm:ss. |
| `to_time` | ISO date-time string | no |  | To Time. End of the date range used to fetch existing bookings (optional). Not sent to the reschedule API. Format: dd-MMM-yyyy HH:mm:ss. |
| `booking_id` | string | yes |  | Appointment. Select the appointment to get details for. A value the product loads from the provider, such as an id; write the value itself. |
| `service_id` | string | no |  | Service (Optional). Select service to filter staff options. A value the product loads from the provider, such as an id; write the value itself. |
| `staff_id` | string | no |  | Staff. Select the staff to reschedule to (use this OR group_id OR start_time) A value the product loads from the provider, such as an id; write the value itself. |
| `group_id` | string | no |  | Group ID. The unique ID of the staff group to reschedule to (use this OR staff_id OR start_time) |
| `start_time` | ISO date-time string | yes |  | New Start Time. The new time to reschedule the appointment to (format: dd-MMM-yyyy HH:mm:ss, use this OR staff_id OR group_id) |

Output fields:

- `returnvalue`: Appointment
- `returnvalue.booking_id`: Booking ID
- `returnvalue.status`: Status
- `returnvalue.start_time`: Start Time
- `returnvalue.end_time`: End Time
- `returnvalue.iso_start_time`: Start Time (ISO) (datetime)
- `returnvalue.iso_end_time`: End Time (ISO) (datetime)
- `returnvalue.time_zone`: Time Zone
- `returnvalue.duration`: Duration
- `returnvalue.pre_buffer`: Pre Buffer (Minutes) (number)
- `returnvalue.post_buffer`: Post Buffer (Minutes) (number)
- `returnvalue.booking_type`: Booking Type
- `returnvalue.service_id`: Service ID
- `returnvalue.service_name`: Service Name
- `returnvalue.service_description`: Service Description
- `returnvalue.workspace_id`: Workspace ID
- `returnvalue.workspace_name`: Workspace Name
- `returnvalue.staff_id`: Staff ID
- `returnvalue.staff_name`: Staff Name
- `returnvalue.staff_designation`: Staff Designation
- `returnvalue.staff_email`: Staff Email (email)
- `returnvalue.staff_contact_number`: Staff Phone
- `returnvalue.customer_name`: Customer Name
- `returnvalue.customer_email`: Customer Email (email)
- `returnvalue.customer_contact_no`: Customer Phone
- `returnvalue.customer_more_info`: Customer Custom Fields
- `returnvalue.customer_booking_time_zone`: Customer Time Zone
- `returnvalue.customer_booking_start_time`: Customer Start Time
- `returnvalue.notes`: Notes
- `returnvalue.cost`: Cost
- `returnvalue.cost_paid`: Cost Paid
- `returnvalue.due`: Amount Due
- `returnvalue.currency`: Currency
- `returnvalue.payment_status`: Payment Status
- `returnvalue.summary_url`: Summary URL (url)
- `returnvalue.summary_embed_url`: Summary Embed URL (url)
- `returnvalue.booked_on`: Booked On (datetime)
- `returnvalue.last_updated_time`: Last Updated (datetime)
- `returnvalue.booked_ip_address`: Booked From IP
- `returnvalue.customer_notification`: Customer Notification
- `returnvalue.triggered_from`: Triggered From
- `returnvalue.appointment_history`: Appointment History
- `returnvalue.appointment_history.old_start_time`: Previous Start Time
- `returnvalue.appointment_history.old_end_time`: Previous End Time
- `returnvalue.appointment_history.old_staff_id`: Previous Staff ID
- `returnvalue.appointment_history.old_staff_name`: Previous Staff Name
- `returnvalue.appointment_history.old_staff_email`: Previous Staff Email (email)
- `returnvalue.appointment_history.old_staff_contact_number`: Previous Staff Phone
- `status`: Status

### `fetchAvailability`

**Fetch Availability.** Look up open appointment slots for a service in a Zoho Bookings workspace on a given date. Scope the lookup to exactly one of staff, group, or resource (the call fails if none is supplied). Use this before booking to find valid times. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspace_id` | string | yes |  | Workspace. Select the workspace to fetch availability for. A value the product loads from the provider, such as an id; write the value itself. |
| `service_id` | string | yes |  | Service. Select the service for which availability is to be fetched. A value the product loads from the provider, such as an id; write the value itself. |
| `staff_id` | string | no |  | Staff. Select the staff member (use this OR group_id OR resource_id) A value the product loads from the provider, such as an id; write the value itself. |
| `group_id` | string | no |  | Group ID. The unique ID of the staff group associated with the service (use this OR staff_id OR resource_id) |
| `resource_id` | string | no |  | Resource. Select the resource (use this OR staff_id OR group_id) A value the product loads from the provider, such as an id; write the value itself. |
| `selected_date` | ISO date-time string | yes |  | Selected Date. The date on which services are checked for availability (format: mm-dd-yyyy) |

Output fields:

- `response`: Response
- `response.returnvalue`: Availability
- `response.returnvalue.time_zone`: Time Zone
- `response.returnvalue.reponse`: Slots Available (boolean)
- `response.returnvalue.data`: Slots
- `response.status`: Status

### `getAppointmentDetails`

**Get Appointment Details.** Retrieve the full details of a single Zoho Bookings appointment by its booking ID. Use the from/to time range to locate the booking ID first. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `from_time` | ISO date-time string | yes |  | From Time. The start time of the appointment (in ISO 8601 format) |
| `to_time` | ISO date-time string | no |  | To Time. The end time of the appointment (in ISO 8601 format) |
| `booking_id` | string | yes |  | Appointment. Select the appointment to get details for. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `response`: Response
- `response.returnvalue`: Appointment
- `response.returnvalue.booking_id`: Booking ID
- `response.returnvalue.status`: Status
- `response.returnvalue.start_time`: Start Time
- `response.returnvalue.end_time`: End Time
- `response.returnvalue.iso_start_time`: Start Time (ISO) (datetime)
- `response.returnvalue.iso_end_time`: End Time (ISO) (datetime)
- `response.returnvalue.time_zone`: Time Zone
- `response.returnvalue.duration`: Duration
- `response.returnvalue.pre_buffer`: Pre Buffer (Minutes) (number)
- `response.returnvalue.post_buffer`: Post Buffer (Minutes) (number)
- `response.returnvalue.booking_type`: Booking Type
- `response.returnvalue.service_id`: Service ID
- `response.returnvalue.service_name`: Service Name
- `response.returnvalue.service_description`: Service Description
- `response.returnvalue.workspace_id`: Workspace ID
- `response.returnvalue.workspace_name`: Workspace Name
- `response.returnvalue.staff_id`: Staff ID
- `response.returnvalue.staff_name`: Staff Name
- `response.returnvalue.staff_designation`: Staff Designation
- `response.returnvalue.staff_email`: Staff Email (email)
- `response.returnvalue.staff_contact_number`: Staff Phone
- `response.returnvalue.customer_name`: Customer Name
- `response.returnvalue.customer_email`: Customer Email (email)
- `response.returnvalue.customer_contact_no`: Customer Phone
- `response.returnvalue.customer_more_info`: Customer Custom Fields
- `response.returnvalue.customer_booking_time_zone`: Customer Time Zone
- `response.returnvalue.customer_booking_start_time`: Customer Start Time
- `response.returnvalue.notes`: Notes
- `response.returnvalue.cost`: Cost
- `response.returnvalue.cost_paid`: Cost Paid
- `response.returnvalue.due`: Amount Due
- `response.returnvalue.currency`: Currency
- `response.returnvalue.payment_status`: Payment Status
- `response.returnvalue.summary_url`: Summary URL (url)
- `response.returnvalue.summary_embed_url`: Summary Embed URL (url)
- `response.returnvalue.booked_on`: Booked On (datetime)
- `response.returnvalue.last_updated_time`: Last Updated (datetime)
- `response.returnvalue.booked_ip_address`: Booked From IP
- `response.returnvalue.customer_notification`: Customer Notification
- `response.returnvalue.triggered_from`: Triggered From
- `response.returnvalue.appointment_history`: Appointment History
- `response.returnvalue.appointment_history.old_start_time`: Previous Start Time
- `response.returnvalue.appointment_history.old_end_time`: Previous End Time
- `response.returnvalue.appointment_history.old_staff_id`: Previous Staff ID
- `response.returnvalue.appointment_history.old_staff_name`: Previous Staff Name
- `response.returnvalue.appointment_history.old_staff_email`: Previous Staff Email (email)
- `response.returnvalue.appointment_history.old_staff_contact_number`: Previous Staff Phone
- `response.status`: Status

### `cancelAppointment`

**Cancel Appointment.** Cancel an existing Zoho Bookings appointment identified by its booking ID. Use the from/to time range to locate the booking ID first. Not idempotent: it submits a status-change request each call, though re-cancelling an already-cancelled booking has no further effect. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `from_time` | ISO date-time string | yes |  | From Time. The starting time for the appointment (format: mm-dd-yyyy HH:mm:ss) |
| `to_time` | ISO date-time string | no |  | To Time. The ending time for the appointment (format: mm-dd-yyyy HH:mm:ss) |
| `booking_id` | string | yes |  | Appointment. Select the appointment to get details for. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `response`: Response
- `response.returnvalue`: Appointment
- `response.returnvalue.booking_id`: Booking ID
- `response.returnvalue.status`: Status
- `response.returnvalue.start_time`: Start Time
- `response.returnvalue.end_time`: End Time
- `response.returnvalue.iso_start_time`: Start Time (ISO) (datetime)
- `response.returnvalue.iso_end_time`: End Time (ISO) (datetime)
- `response.returnvalue.time_zone`: Time Zone
- `response.returnvalue.duration`: Duration
- `response.returnvalue.pre_buffer`: Pre Buffer (Minutes) (number)
- `response.returnvalue.post_buffer`: Post Buffer (Minutes) (number)
- `response.returnvalue.booking_type`: Booking Type
- `response.returnvalue.service_id`: Service ID
- `response.returnvalue.service_name`: Service Name
- `response.returnvalue.service_description`: Service Description
- `response.returnvalue.workspace_id`: Workspace ID
- `response.returnvalue.workspace_name`: Workspace Name
- `response.returnvalue.staff_id`: Staff ID
- `response.returnvalue.staff_name`: Staff Name
- `response.returnvalue.staff_designation`: Staff Designation
- `response.returnvalue.staff_email`: Staff Email (email)
- `response.returnvalue.staff_contact_number`: Staff Phone
- `response.returnvalue.customer_name`: Customer Name
- `response.returnvalue.customer_email`: Customer Email (email)
- `response.returnvalue.customer_contact_no`: Customer Phone
- `response.returnvalue.customer_more_info`: Customer Custom Fields
- `response.returnvalue.customer_booking_time_zone`: Customer Time Zone
- `response.returnvalue.customer_booking_start_time`: Customer Start Time
- `response.returnvalue.notes`: Notes
- `response.returnvalue.cost`: Cost
- `response.returnvalue.cost_paid`: Cost Paid
- `response.returnvalue.due`: Amount Due
- `response.returnvalue.currency`: Currency
- `response.returnvalue.payment_status`: Payment Status
- `response.returnvalue.summary_url`: Summary URL (url)
- `response.returnvalue.summary_embed_url`: Summary Embed URL (url)
- `response.returnvalue.booked_on`: Booked On (datetime)
- `response.returnvalue.last_updated_time`: Last Updated (datetime)
- `response.returnvalue.booked_ip_address`: Booked From IP
- `response.returnvalue.customer_notification`: Customer Notification
- `response.returnvalue.triggered_from`: Triggered From
- `response.returnvalue.appointment_history`: Appointment History
- `response.returnvalue.appointment_history.old_start_time`: Previous Start Time
- `response.returnvalue.appointment_history.old_end_time`: Previous End Time
- `response.returnvalue.appointment_history.old_staff_id`: Previous Staff ID
- `response.returnvalue.appointment_history.old_staff_name`: Previous Staff Name
- `response.returnvalue.appointment_history.old_staff_email`: Previous Staff Email (email)
- `response.returnvalue.appointment_history.old_staff_contact_number`: Previous Staff Phone
- `response.status`: Status

### `zoho_bookings_book_appointment`

**Book Appointment.** Book a new appointment for a customer on a service at a start time. Assign it to a staff member, a resource or a staff group (one is required); use Get Available Slots first to pick a free time. Not idempotent: each call books a separate appointment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `serviceId` | string | yes |  | Service ID. Service ID, e.g. "4512401000000032056". Use List Services to find it. |
| `staffId` | string | no |  | Staff ID. Staff member ID. Use List Staff to find it. |
| `resourceId` | string | no |  | Resource ID. Resource ID. Use List Resources to find it. |
| `groupId` | string | no |  | Group ID. Staff group ID for a collective-booking service, as shown in Zoho Bookings. |
| `fromTime` | ISO date-time string | yes |  | Start Time. Start of the appointment. ISO 8601 without an offset, e.g. 2026-11-03T14:30:00; sent to Zoho as that wall-clock time. |
| `toTime` | ISO date-time string | no |  | End Time. End of the booking; only for resource-booking services. ISO 8601 without an offset, e.g. 2026-11-03T14:30:00; sent to Zoho as that wall-clock time. |
| `timezone` | string | no |  | Time Zone. IANA time zone for the appointment, e.g. "America/New_York". Defaults to the workspace time zone. |
| `customerName` | string | yes |  | Customer Name. |
| `customerEmail` | string | yes |  | Customer Email. |
| `customerPhone` | string | yes |  | Customer Phone. |
| `notes` | string | no |  | Notes. Notes about the appointment. |
| `additionalFields` | JSON | no |  | Custom Fields. Values for the booking form's custom fields, keyed by field label, e.g. {"Company": "Acme"}. |
| `costPaid` | number | no |  | Amount Paid. Amount the customer already paid. |

Output fields:

- `booking_id`: Booking ID
- `status`: Status
- `start_time`: Start Time
- `end_time`: End Time
- `iso_start_time`: Start Time (ISO) (datetime)
- `iso_end_time`: End Time (ISO) (datetime)
- `time_zone`: Time Zone
- `duration`: Duration
- `pre_buffer`: Pre Buffer (Minutes) (number)
- `post_buffer`: Post Buffer (Minutes) (number)
- `booking_type`: Booking Type
- `service_id`: Service ID
- `service_name`: Service Name
- `service_description`: Service Description
- `workspace_id`: Workspace ID
- `workspace_name`: Workspace Name
- `staff_id`: Staff ID
- `staff_name`: Staff Name
- `staff_designation`: Staff Designation
- `staff_email`: Staff Email (email)
- `staff_contact_number`: Staff Phone
- `customer_name`: Customer Name
- `customer_email`: Customer Email (email)
- `customer_contact_no`: Customer Phone
- `customer_more_info`: Customer Custom Fields
- `customer_booking_time_zone`: Customer Time Zone
- `customer_booking_start_time`: Customer Start Time
- `notes`: Notes
- `cost`: Cost
- `cost_paid`: Cost Paid
- `due`: Amount Due
- `currency`: Currency
- `payment_status`: Payment Status
- `summary_url`: Summary URL (url)
- `summary_embed_url`: Summary Embed URL (url)
- `booked_on`: Booked On (datetime)
- `last_updated_time`: Last Updated (datetime)
- `booked_ip_address`: Booked From IP
- `customer_notification`: Customer Notification
- `triggered_from`: Triggered From
- `triggered_by`: Triggered By (email)
- `resource_id`: Resource ID
- `resource_name`: Resource Name
- `resource_description`: Resource Description
- `maintainer_email`: Resource Maintainer Email (email)

### `zoho_bookings_get_appointment`

**Get Appointment.** Get the full details of one appointment (customer, service, staff, times, status) by its booking ID. Use List Appointments to search by date, customer or status instead. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `bookingId` | string | yes |  | Booking ID. Booking ID of the appointment, e.g. "#AN-00014". Use List Appointments or the result of Book Appointment to find it. |

Output fields:

- `booking_id`: Booking ID
- `status`: Status
- `start_time`: Start Time
- `end_time`: End Time
- `iso_start_time`: Start Time (ISO) (datetime)
- `iso_end_time`: End Time (ISO) (datetime)
- `time_zone`: Time Zone
- `duration`: Duration
- `pre_buffer`: Pre Buffer (Minutes) (number)
- `post_buffer`: Post Buffer (Minutes) (number)
- `booking_type`: Booking Type
- `service_id`: Service ID
- `service_name`: Service Name
- `service_description`: Service Description
- `workspace_id`: Workspace ID
- `workspace_name`: Workspace Name
- `staff_id`: Staff ID
- `staff_name`: Staff Name
- `staff_designation`: Staff Designation
- `staff_email`: Staff Email (email)
- `staff_contact_number`: Staff Phone
- `customer_name`: Customer Name
- `customer_email`: Customer Email (email)
- `customer_contact_no`: Customer Phone
- `customer_more_info`: Customer Custom Fields
- `customer_booking_time_zone`: Customer Time Zone
- `customer_booking_start_time`: Customer Start Time
- `notes`: Notes
- `cost`: Cost
- `cost_paid`: Cost Paid
- `due`: Amount Due
- `currency`: Currency
- `payment_status`: Payment Status
- `summary_url`: Summary URL (url)
- `summary_embed_url`: Summary Embed URL (url)
- `booked_on`: Booked On (datetime)
- `last_updated_time`: Last Updated (datetime)
- `booked_ip_address`: Booked From IP
- `customer_notification`: Customer Notification
- `triggered_from`: Triggered From
- `appointment_history`: Appointment History
- `appointment_history.old_start_time`: Previous Start Time
- `appointment_history.old_end_time`: Previous End Time
- `appointment_history.old_staff_id`: Previous Staff ID
- `appointment_history.old_staff_name`: Previous Staff Name
- `appointment_history.old_staff_email`: Previous Staff Email (email)
- `appointment_history.old_staff_contact_number`: Previous Staff Phone

### `zoho_bookings_list_appointments`

**List Appointments.** List appointments between two times, optionally filtered by service, staff, resource, status or customer (name, email and phone match on "contains"). With no times it returns today's appointments; with only a start time, one day from it. Returns one page; when next_page_available is true, call again with the next page and the same filters. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fromTime` | ISO date-time string | no |  | From Time. Start of the range. ISO 8601 without an offset, e.g. 2026-11-03T14:30:00; sent to Zoho as that wall-clock time. |
| `toTime` | ISO date-time string | no |  | To Time. End of the range. ISO 8601 without an offset, e.g. 2026-11-03T14:30:00; sent to Zoho as that wall-clock time. |
| `serviceId` | string | no |  | Service ID. Service ID, e.g. "4512401000000032056". Use List Services to find it. |
| `staffId` | string | no |  | Staff ID. Staff member ID. Use List Staff to find it. |
| `resourceId` | string | no |  | Resource ID. Resource ID. Use List Resources to find it. |
| `status` | string | no |  | Status. One of `"UPCOMING"`, `"ONGOING"`, `"PENDING"`, `"COMPLETED"`, `"CANCEL"`, `"NO_SHOW"`, `"PENDING_PAYMENT"`, `"PAYMENT_FAILURE"`. |
| `customerName` | string | no |  | Customer Name. |
| `customerEmail` | string | no |  | Customer Email. |
| `customerPhone` | string | no |  | Customer Phone. |
| `createdFrom` | ISO date-time string | no |  | Booked From. Only appointments booked at or after this time. ISO 8601 without an offset, e.g. 2026-11-03T14:30:00; sent to Zoho as that wall-clock time. |
| `createdTill` | ISO date-time string | no |  | Booked Until. Only appointments booked at or before this time. ISO 8601 without an offset, e.g. 2026-11-03T14:30:00; sent to Zoho as that wall-clock time. |
| `includeCustomFields` | boolean | no |  | Include Custom Fields. Also return the booking form's custom fields (smaller pages). |
| `page` | number | no |  | Page. Page number, starting at 1. Defaults to 1. |
| `limit` | number | no |  | Limit. Appointments per page (1-100). Defaults to 50. |

Output fields:

- `appointments`: Appointments
- `appointments[].booking_id`: Booking ID
- `appointments[].status`: Status
- `appointments[].start_time`: Start Time
- `appointments[].end_time`: End Time
- `appointments[].iso_start_time`: Start Time (ISO) (datetime)
- `appointments[].iso_end_time`: End Time (ISO) (datetime)
- `appointments[].time_zone`: Time Zone
- `appointments[].duration`: Duration
- `appointments[].pre_buffer`: Pre Buffer (Minutes) (number)
- `appointments[].post_buffer`: Post Buffer (Minutes) (number)
- `appointments[].booking_type`: Booking Type
- `appointments[].service_id`: Service ID
- `appointments[].service_name`: Service Name
- `appointments[].service_description`: Service Description
- `appointments[].workspace_id`: Workspace ID
- `appointments[].workspace_name`: Workspace Name
- `appointments[].staff_id`: Staff ID
- `appointments[].staff_name`: Staff Name
- `appointments[].staff_designation`: Staff Designation
- `appointments[].staff_email`: Staff Email (email)
- `appointments[].staff_contact_number`: Staff Phone
- `appointments[].customer_name`: Customer Name
- `appointments[].customer_email`: Customer Email (email)
- `appointments[].customer_contact_no`: Customer Phone
- `appointments[].customer_more_info`: Customer Custom Fields
- `appointments[].customer_booking_time_zone`: Customer Time Zone
- `appointments[].customer_booking_start_time`: Customer Start Time
- `appointments[].notes`: Notes
- `appointments[].cost`: Cost
- `appointments[].cost_paid`: Cost Paid
- `appointments[].due`: Amount Due
- `appointments[].currency`: Currency
- `appointments[].payment_status`: Payment Status
- `appointments[].summary_url`: Summary URL (url)
- `appointments[].summary_embed_url`: Summary Embed URL (url)
- `appointments[].booked_on`: Booked On (datetime)
- `appointments[].last_updated_time`: Last Updated (datetime)
- `appointments[].booked_ip_address`: Booked From IP
- `appointments[].customer_notification`: Customer Notification
- `appointments[].triggered_from`: Triggered From
- `appointments[].triggered_by`: Triggered By (email)
- `appointments[].resource_id`: Resource ID
- `appointments[].resource_name`: Resource Name
- `appointments[].resource_description`: Resource Description
- `appointments[].maintainer_email`: Resource Maintainer Email (email)
- `count`: Count (number)
- `page`: Page (number)
- `next_page_available`: Next Page Available (boolean)

### `zoho_bookings_update_appointment_status`

**Update Appointment Status.** Set an appointment's status to completed, cancelled or no-show by its booking ID. Completed and no-show are accepted only after the appointment's start time. Cancelling frees the slot and can't be undone through the API. Use Reschedule Appointment to move it instead. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `bookingId` | string | yes |  | Booking ID. Booking ID of the appointment, e.g. "#AN-00014". Use List Appointments or the result of Book Appointment to find it. |
| `status` | string | yes |  | Status. One of `"completed"`, `"cancel"`, `"noshow"`. |

Output fields:

- `booking_id`: Booking ID
- `status`: Status
- `start_time`: Start Time
- `end_time`: End Time
- `iso_start_time`: Start Time (ISO) (datetime)
- `iso_end_time`: End Time (ISO) (datetime)
- `time_zone`: Time Zone
- `duration`: Duration
- `pre_buffer`: Pre Buffer (Minutes) (number)
- `post_buffer`: Post Buffer (Minutes) (number)
- `booking_type`: Booking Type
- `service_id`: Service ID
- `service_name`: Service Name
- `service_description`: Service Description
- `workspace_id`: Workspace ID
- `workspace_name`: Workspace Name
- `staff_id`: Staff ID
- `staff_name`: Staff Name
- `staff_designation`: Staff Designation
- `staff_email`: Staff Email (email)
- `staff_contact_number`: Staff Phone
- `customer_name`: Customer Name
- `customer_email`: Customer Email (email)
- `customer_contact_no`: Customer Phone
- `customer_more_info`: Customer Custom Fields
- `customer_booking_time_zone`: Customer Time Zone
- `customer_booking_start_time`: Customer Start Time
- `notes`: Notes
- `cost`: Cost
- `cost_paid`: Cost Paid
- `due`: Amount Due
- `currency`: Currency
- `payment_status`: Payment Status
- `summary_url`: Summary URL (url)
- `summary_embed_url`: Summary Embed URL (url)
- `booked_on`: Booked On (datetime)
- `last_updated_time`: Last Updated (datetime)
- `booked_ip_address`: Booked From IP
- `customer_notification`: Customer Notification
- `triggered_from`: Triggered From
- `appointment_history`: Appointment History
- `appointment_history.old_start_time`: Previous Start Time
- `appointment_history.old_end_time`: Previous End Time
- `appointment_history.old_staff_id`: Previous Staff ID
- `appointment_history.old_staff_name`: Previous Staff Name
- `appointment_history.old_staff_email`: Previous Staff Email (email)
- `appointment_history.old_staff_contact_number`: Previous Staff Phone

### `zoho_bookings_update_appointment_details`

**Update Appointment Details.** Replace the notes and/or set custom booking fields on an appointment by its booking ID. Only the fields you pass change. Use Reschedule Appointment to change its time or staff. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `bookingId` | string | yes |  | Booking ID. Booking ID of the appointment, e.g. "#AN-00014". Use List Appointments or the result of Book Appointment to find it. |
| `notes` | string | no |  | Notes. New notes; replaces the existing notes. |
| `customFields` | JSON | no |  | Custom Fields. Custom booking fields to set, keyed by field label, e.g. {"Department": "Sales"}. |

Output fields:

- `status`: Status
- `message`: Message

### `zoho_bookings_reschedule_appointment`

**Reschedule Appointment.** Move an appointment, by its booking ID, to a new start time and/or a different staff member or staff group. Provide at least one of the three; use Get Available Slots to pick a free time. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `bookingId` | string | yes |  | Booking ID. Booking ID of the appointment, e.g. "#AN-00014". Use List Appointments or the result of Book Appointment to find it. |
| `startTime` | ISO date-time string | no |  | New Start Time. ISO 8601 without an offset, e.g. 2026-11-03T14:30:00; sent to Zoho as that wall-clock time. |
| `staffId` | string | no |  | Staff ID. Staff member ID. Use List Staff to find it. |
| `groupId` | string | no |  | Group ID. Staff group ID for a collective-booking service, as shown in Zoho Bookings. |

Output fields:

- `booking_id`: Booking ID
- `status`: Status
- `start_time`: Start Time
- `end_time`: End Time
- `iso_start_time`: Start Time (ISO) (datetime)
- `iso_end_time`: End Time (ISO) (datetime)
- `time_zone`: Time Zone
- `duration`: Duration
- `pre_buffer`: Pre Buffer (Minutes) (number)
- `post_buffer`: Post Buffer (Minutes) (number)
- `booking_type`: Booking Type
- `service_id`: Service ID
- `service_name`: Service Name
- `service_description`: Service Description
- `workspace_id`: Workspace ID
- `workspace_name`: Workspace Name
- `staff_id`: Staff ID
- `staff_name`: Staff Name
- `staff_designation`: Staff Designation
- `staff_email`: Staff Email (email)
- `staff_contact_number`: Staff Phone
- `customer_name`: Customer Name
- `customer_email`: Customer Email (email)
- `customer_contact_no`: Customer Phone
- `customer_more_info`: Customer Custom Fields
- `customer_booking_time_zone`: Customer Time Zone
- `customer_booking_start_time`: Customer Start Time
- `notes`: Notes
- `cost`: Cost
- `cost_paid`: Cost Paid
- `due`: Amount Due
- `currency`: Currency
- `payment_status`: Payment Status
- `summary_url`: Summary URL (url)
- `summary_embed_url`: Summary Embed URL (url)
- `booked_on`: Booked On (datetime)
- `last_updated_time`: Last Updated (datetime)
- `booked_ip_address`: Booked From IP
- `customer_notification`: Customer Notification
- `triggered_from`: Triggered From
- `appointment_history`: Appointment History
- `appointment_history.old_start_time`: Previous Start Time
- `appointment_history.old_end_time`: Previous End Time
- `appointment_history.old_staff_id`: Previous Staff ID
- `appointment_history.old_staff_name`: Previous Staff Name
- `appointment_history.old_staff_email`: Previous Staff Email (email)
- `appointment_history.old_staff_contact_number`: Previous Staff Phone

### `zoho_bookings_get_available_slots`

**Get Available Slots.** Get the open time slots on one date for a service, for a staff member, resource or staff group (one is required). Use it before Book Appointment or Reschedule Appointment. Slot times use the time format set in the Zoho Bookings account. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `serviceId` | string | yes |  | Service ID. Service ID, e.g. "4512401000000032056". Use List Services to find it. |
| `date` | ISO date-time string | yes |  | Date. Day to check; only the date part is used. ISO 8601 without an offset, e.g. 2026-11-03T14:30:00; sent to Zoho as that wall-clock time. |
| `staffId` | string | no |  | Staff ID. Staff member ID. Use List Staff to find it. |
| `resourceId` | string | no |  | Resource ID. Resource ID. Use List Resources to find it. |
| `groupId` | string | no |  | Group ID. Staff group ID for a collective-booking service, as shown in Zoho Bookings. |

Output fields:

- `time_zone`: Time Zone
- `slots`: Slots

### `zoho_bookings_list_workspaces`

**List Workspaces.** List every workspace in the Zoho Bookings account with its ID and name, or get one workspace by ID. Workspace IDs are needed by List Services, Create Service and Create Resource. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | no |  | Workspace ID. Return only this workspace. Leave empty to list all. |

Output fields:

- `workspaces`: Workspaces
- `workspaces[].id`: Workspace ID
- `workspaces[].name`: Name
- `workspaces[].embed_url`: Embed URL (url)
- `count`: Count (number)

### `zoho_bookings_create_workspace`

**Create Workspace.** Create a workspace with a name. Returns the new workspace ID. The account plan limits how many workspaces can exist. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. 2-50 characters, without \|/\,?{}<>:;"'` characters. |

Output fields:

- `id`: ID
- `name`: Name

### `zoho_bookings_update_workspace`

**Update Workspace.** Change a workspace's name, status (active or inactive), description, notification senders or policies. Only the fields you pass change; at least one is required. Use List Workspaces for the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID, e.g. "4512401000000032020". Use List Workspaces to find it. |
| `name` | string | no |  | Name. |
| `status` | string | no |  | Status. One of `"active"`, `"in_active"`. |
| `description` | string | no |  | Description. Up to 2000 characters. |
| `mailNotifications` | JSON | no |  | Mail Notifications. Sender settings, e.g. {"customer": {"email": "business", "replyto": "superadmin", "cc": "staff"}, "staff": {"email": "bookings", "replyto": "customer"}}. |
| `policiesAndPreferences` | JSON | no |  | Policies and Preferences. Workspace policies, e.g. {"scheduling_interval": 15, "customer_select_staff": "true", "prefix": "LA", "minimum_booking_notice": 30, "enable_cancel": "true"}. |

Output fields:

- `status`: Status
- `message`: Message

### `zoho_bookings_delete_workspace`

**Delete Workspace.** Permanently delete a workspace by ID. Fails while it has future appointments or a booked group service; by default it also fails when it has past appointments. To hide a workspace instead, set its status to inactive with Update Workspace. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID, e.g. "4512401000000032020". Use List Workspaces to find it. |
| `ignorePastAppointments` | boolean | no |  | Delete Even With Past Appointments. Delete the workspace even if it has past appointments. Defaults to false. |

Output fields:

- `status`: Status
- `message`: Message

### `zoho_bookings_list_services`

**List Services.** List the services in a workspace with their IDs, durations, costs and assigned staff, optionally narrowed to one service or to the services a staff member offers. Inactive services are not returned. Use List Workspaces for the workspace ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID, e.g. "4512401000000032020". Use List Workspaces to find it. |
| `serviceId` | string | no |  | Service ID. Return only this service. |
| `staffId` | string | no |  | Staff ID. Return only services this staff member offers. |

Output fields:

- `services`: Services
- `services[].id`: Service ID
- `services[].name`: Name
- `services[].service_type`: Service Type
- `services[].duration`: Duration
- `services[].buffertime`: Buffer Time
- `services[].pre_buffer`: Pre Buffer (Minutes) (number)
- `services[].post_buffer`: Post Buffer (Minutes) (number)
- `services[].price`: Price (number)
- `services[].currency`: Currency
- `services[].description`: Description
- `services[].assigned_staffs`: Staff IDs
- `services[].assigned_workspace`: Workspace ID
- `services[].let_customer_select_staff`: Customer Selects Staff (boolean)
- `services[].embed_url`: Embed URL (url)
- `count`: Count (number)

### `zoho_bookings_create_service`

**Create Service.** Create a one-on-one or resource-booking service in a workspace (group and collective services are not supported). Returns the new service ID. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID, e.g. "4512401000000032020". Use List Workspaces to find it. |
| `name` | string | yes |  | Name. |
| `serviceType` | string | no |  | Service Type. Defaults to one-on-one. One of `"one_on_one"`, `"resource"`. |
| `duration` | number | no |  | Duration (minutes). |
| `cost` | number | no |  | Cost. |
| `preBuffer` | number | no |  | Buffer Before (minutes). |
| `postBuffer` | number | no |  | Buffer After (minutes). |
| `description` | string | no |  | Description. |
| `staffIds` | array | no |  | Staff IDs. Staff to assign. Use List Staff. |
| `meetingMode` | string | no |  | Meeting Mode. One of `"online"`, `"offline"`. |
| `meetingType` | string | no |  | Meeting Type. Required when Meeting Mode is online: zohomeeting, zoom, teams or gmeet. When offline: an in-person location of the workspace, or empty. |
| `resourceIds` | array | no |  | Resource IDs. Resources to assign (resource services). Use List Resources. |

Output fields:

- `id`: ID
- `name`: Name

### `zoho_bookings_update_service`

**Update Service.** Change a one-on-one service's name, duration, cost, buffers, description, assigned staff, meeting mode or status (active or inactive). Only the fields you pass change; Staff IDs replaces the whole assigned list. Use List Services for the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `serviceId` | string | yes |  | Service ID. Service ID, e.g. "4512401000000032056". Use List Services to find it. |
| `name` | string | no |  | Name. |
| `status` | string | no |  | Status. One of `"active"`, `"in_active"`. |
| `duration` | number | no |  | Duration (minutes). |
| `cost` | number | no |  | Cost. |
| `preBuffer` | number | no |  | Buffer Before (minutes). |
| `postBuffer` | number | no |  | Buffer After (minutes). |
| `description` | string | no |  | Description. |
| `staffIds` | array | no |  | Staff IDs. Staff to assign. Use List Staff. |
| `meetingMode` | string | no |  | Meeting Mode. One of `"online"`, `"offline"`. |
| `meetingType` | string | no |  | Meeting Type. Required when Meeting Mode is online: zohomeeting, zoom, teams or gmeet. When offline: an in-person location of the workspace, or empty. |

Output fields:

- `status`: Status
- `message`: Message

### `zoho_bookings_delete_service`

**Delete Service.** Permanently delete a one-on-one service by ID. To hide it instead, set its status to inactive with Update Service. Use List Services for the ID. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `serviceId` | string | yes |  | Service ID. Service ID, e.g. "4512401000000032056". Use List Services to find it. |

Output fields:

- `status`: Status
- `message`: Message

### `zoho_bookings_list_staff`

**List Staff.** List staff members with their IDs, emails and roles, optionally filtered by workspace, by a service they offer, by staff ID, or by email ("contains" match). Staff IDs are needed by Book Appointment, Get Available Slots and List Appointments. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | no |  | Workspace ID. Workspace ID, e.g. "4512401000000032020". Use List Workspaces to find it. |
| `serviceId` | string | no |  | Service ID. Only staff who offer this service. |
| `staffId` | string | no |  | Staff ID. Return only this staff member. |
| `staffEmail` | string | no |  | Staff Email. Only staff whose email contains this text. |

Output fields:

- `staff`: Staff
- `staff[].id`: Staff ID
- `staff[].name`: Name
- `staff[].email`: Email (email)
- `staff[].role`: Role
- `staff[].designation`: Designation
- `staff[].phone_number`: Phone
- `staff[].gender`: Gender
- `staff[].date_of_birth`: Date of Birth
- `staff[].additional_information`: Additional Information
- `staff[].photo`: Photo (image)
- `staff[].assigned_services`: Service IDs
- `staff[].assigned_workspaces`: Workspace IDs
- `staff[].embed_url`: Embed URL (url)
- `count`: Count (number)

### `zoho_bookings_add_staff`

**Add Staff.** Add a staff member (name and email) and optionally assign services. Needs an Admin or Super Admin connection, uses one of the plan's staff seats, and staff can't be removed through the API. Returns the new staff ID, name and email; a newly added staff member may not appear in List Staff right away. Fails if the email already exists. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `email` | string | yes |  | Email. |
| `role` | string | no |  | Role. One of `"Admin"`, `"Manager"`, `"Staff"`. |
| `designation` | string | no |  | Designation. Job title, e.g. "Consultant". |
| `phone` | string | no |  | Phone. |
| `gender` | string | no |  | Gender. |
| `dob` | ISO date-time string | no |  | Date of Birth. ISO 8601 without an offset, e.g. 2026-11-03T14:30:00; sent to Zoho as that wall-clock time. |
| `additionalInfo` | string | no |  | Additional Info. |
| `serviceIds` | array | no |  | Service IDs. Services to assign. Use List Services. |

Output fields:

- `id`: Staff ID
- `name`: Name
- `email`: Email (email)
- `status`: Status

### `zoho_bookings_list_resources`

**List Resources.** List bookable resources (rooms, equipment) with their IDs and names, optionally narrowed to one resource or to those assigned to a service. Resource IDs are needed by Book Appointment and Get Available Slots. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `serviceId` | string | no |  | Service ID. Only resources assigned to this service. |
| `resourceId` | string | no |  | Resource ID. Return only this resource. |

Output fields:

- `resources`: Resources
- `resources[].id`: Resource ID
- `resources[].name`: Name
- `count`: Count (number)

### `zoho_bookings_create_resource`

**Create Resource.** Create a bookable resource (a room, equipment) in one or more workspaces. Returns the new resource with its ID. Resources depend on the account plan. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `description` | string | no |  | Description. |
| `workspaceIds` | array | yes |  | Workspace IDs. Workspaces the resource belongs to (at least one). Use List Workspaces. |

Output fields:

- `id`: Resource ID
- `name`: Name
- `description`: Description
- `assigned_workspaces`: Workspace IDs
- `user_in_charge`: User in Charge (email)
- `status`: Status

### `zoho_bookings_update_resource`

**Update Resource.** Change a resource's name, status, description, workspaces, services or person in charge. Only the fields you pass change; the workspace and service lists replace the current ones. Use List Resources for the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `resourceId` | string | yes |  | Resource ID. Resource ID. Use List Resources to find it. |
| `name` | string | no |  | Name. |
| `status` | string | no |  | Status. One of `"active"`, `"in_active"`. |
| `description` | string | no |  | Description. |
| `workspaceIds` | array | no |  | Workspace IDs. Use List Workspaces. |
| `serviceIds` | array | no |  | Service IDs. Use List Services. |
| `userInCharge` | string | no |  | User in Charge. Email of the staff member in charge of the resource. |
| `ignorePastAppointments` | boolean | no |  | Update Past Appointments. Also apply the new details to past appointments. Defaults to false. |

Output fields:

- `message`: Resource
- `message.id`: Resource ID
- `message.name`: Name
- `message.description`: Description
- `message.assigned_workspaces`: Workspace IDs
- `message.user_in_charge`: User in Charge (email)
- `message.status`: Status
- `message.assigned_services`: Service IDs
- `status`: Status

### `zoho_bookings_delete_resource`

**Delete Resource.** Permanently delete a resource by ID. Fails while it is assigned to a service or has upcoming appointments. To hide it instead, set its status to inactive with Update Resource. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `resourceId` | string | yes |  | Resource ID. Resource ID. Use List Resources to find it. |
| `ignorePastAppointments` | boolean | no |  | Update Past Appointments. Also update the resource details on past appointments. Defaults to false. |

Output fields:

- `message`: Message
- `status`: Status

### `zoho_bookings_create_customer`

**Create Customer.** Create a customer, added as a guest. Pass Name, or First Name and Last Name, depending on how the account's customer name field is set up. Keep the returned customer ID: there is no action to look customers up later, and Update Customer and Delete Customer need it. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Name. Full name. Use this when the account stores a single name field; otherwise use First Name and Last Name. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `email` | string | no |  | Email. |
| `phone` | string | no |  | Phone. With country code, e.g. "+11345678901". |

Output fields:

- `id`: Customer ID
- `name`: Name
- `email`: Email (email)
- `contact_number`: Phone
- `type`: Type
- `status`: Status

### `zoho_bookings_update_customer`

**Update Customer.** Change a customer's name, email or phone by customer ID. Only the fields you pass change. The ID comes from Create Customer or from the customer's page URL in Zoho Bookings. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerId` | string | yes |  | Customer ID. From Create Customer, or the number in the customer's page URL in Zoho Bookings. |
| `name` | string | no |  | Name. Full name. Use this when the account stores a single name field; otherwise use First Name and Last Name. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `email` | string | no |  | Email. |
| `phone` | string | no |  | Phone. With country code, e.g. "+11345678901". |

Output fields:

- `id`: Customer ID
- `name`: Name
- `email`: Email (email)
- `contact_number`: Phone
- `type`: Type
- `status`: Status

### `zoho_bookings_delete_customer`

**Delete Customer.** Permanently delete a customer by customer ID. Fails while the customer has upcoming appointments. The ID comes from Create Customer or from the customer's page URL in Zoho Bookings. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerId` | string | yes |  | Customer ID. From Create Customer, or the number in the customer's page URL in Zoho Bookings. |

Output fields:

- `message`: Message
- `status`: Status

### `zoho_bookings_list_date_overrides`

**List Date Overrides.** List date overrides (unavailability or additional availability) for the business, a staff member or a resource, optionally within a date range. Returns up to 50 per page; when next_page_available is true, call again with the next page and the same filters. Override IDs are needed by Update and Delete Date Overrides. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `availabilityFor` | string | yes |  | Applies To. Whose availability the overrides belong to. One of `"business"`, `"staff"`, `"resource"`. |
| `availabilityForId` | string | no |  | Staff or Resource ID. Required for a staff member or resource. Use List Staff or List Resources. |
| `type` | string | no |  | Type. One of `"unavailability"`, `"additional_availability"`. |
| `fromTime` | string | no |  | From. Start of the range, e.g. "01-Dec-2026". |
| `toTime` | string | no |  | To. End of the range, e.g. "31-Dec-2026". Requires From. |
| `page` | number | no |  | Page. Page number, starting at 1. Defaults to 1. |

Output fields:

- `overrides`: Overrides
- `overrides[].id`: Override ID
- `overrides[].type`: Type
- `overrides[].mode`: Mode
- `overrides[].dates`: Dates
- `overrides[].from_date`: From Date
- `overrides[].to_date`: To Date
- `overrides[].all_day`: All Day
- `overrides[].available_times`: Hours
- `overrides[].available_times[].from_time`: From
- `overrides[].available_times[].to_time`: To
- `overrides[].reason`: Reason
- `count`: Count (number)
- `page`: Page (number)
- `next_page_available`: Next Page Available (boolean)

### `zoho_bookings_create_date_overrides`

**Create Date Overrides.** Create 1-10 date overrides that block time (unavailability) or open extra hours (additional_availability) for the business, a staff member or a resource. Past dates are rejected. Returns each override with its ID. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `availabilityFor` | string | yes |  | Applies To. Whose availability the overrides belong to. One of `"business"`, `"staff"`, `"resource"`. |
| `availabilityForId` | string | no |  | Staff or Resource ID. Required for a staff member or resource. Use List Staff or List Resources. |
| `overrides` | JSON | yes |  | Overrides. Array of 1-10 overrides. Each has type ("unavailability" or "additional_availability"), mode ("specific_dates" with dates ["27-Dec-2026"], "date_range" or "custom_range" with from_date/to_date "27-Dec-2026"), all_day (true/false), available_times [{"from_time": "09:00", "to_time": "13:00"}] when no… |

Output fields:

- `status`: Status
- `overrides`: Overrides
- `overrides[].id`: Override ID
- `overrides[].type`: Type
- `overrides[].mode`: Mode
- `overrides[].dates`: Dates
- `overrides[].from_date`: From Date
- `overrides[].to_date`: To Date
- `overrides[].all_day`: All Day (boolean)
- `overrides[].available_times`: Hours
- `overrides[].available_times[].from_time`: From
- `overrides[].available_times[].to_time`: To
- `overrides[].reason`: Reason

### `zoho_bookings_update_date_overrides`

**Update Date Overrides.** Replace 1-10 existing date overrides by ID. Each override is sent in full (id, type and mode are required), so read it with List Date Overrides first and change only what you need. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `overrides` | JSON | yes |  | Overrides. Array of 1-10 overrides, each with id, type, mode and the same fields as Create Date Overrides, e.g. [{"id": "82045000000210001", "type": "unavailability", "mode": "specific_dates", "dates": ["27-Dec-2026"], "all_day": true}]. |

Output fields:

- `status`: Status
- `overrides`: Overrides
- `overrides[].id`: Override ID
- `overrides[].type`: Type
- `overrides[].mode`: Mode
- `overrides[].dates`: Dates
- `overrides[].all_day`: All Day (boolean)
- `overrides[].available_times`: Hours
- `overrides[].available_times[].from_time`: From
- `overrides[].available_times[].to_time`: To
- `overrides[].reason`: Reason

### `zoho_bookings_delete_date_overrides`

**Delete Date Overrides.** Permanently delete 1-10 date overrides by ID, restoring the regular working hours for those dates. Use List Date Overrides for the IDs. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `ids` | array | yes |  | Override IDs. 1-10 IDs from List Date Overrides. |

Output fields:

- `status`: Status
- `message`: Message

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
