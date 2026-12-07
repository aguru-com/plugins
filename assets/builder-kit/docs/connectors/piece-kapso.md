# Kapso

Send and receive WhatsApp messages, media, templates, and more using the Kapso WhatsApp API.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-kapso'
```

Categories: COMMUNICATION. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Your Kapso API key. You can obtain it from your [Kapso dashboard](https://app.kapso.ai).

## Actions

### `send_text_message`

**Send Text Message.** Sends a plain text WhatsApp message to a recipient phone number from a connected WhatsApp Business number. Use for free-form text replies; choose Send Template Message instead when initiating a conversation outside the 24-hour customer service window. Requires the recipient number in international format. Each call delivers a new message, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `businessAccountId` | string | yes |  | Business Account ID. Your WhatsApp Business Account ID, shown in the Kapso dashboard. |
| `phoneNumberId` | string | yes |  | Phone Number. The WhatsApp number that sends the message. A value the product loads from the provider, such as an id; write the value itself. |
| `to` | string | yes |  | Recipient Phone Number. The person's WhatsApp number, with country code. |
| `body` | string | yes |  | Message. Up to 4,096 characters. WhatsApp formatting such as *bold* works. |
| `previewUrl` | boolean | no | `false` | Link Preview. Show a preview of the first link in the message. |

### `send_buttons`

**Send Button Message.** Sends an interactive WhatsApp message with up to 3 reply buttons, each carrying an ID returned when the user taps it. Use when you want the recipient to pick from a small set of quick-reply options rather than typing. Button titles are capped at 20 characters. Each call delivers a new message, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `businessAccountId` | string | yes |  | Business Account ID. Your WhatsApp Business Account ID, shown in the Kapso dashboard. |
| `phoneNumberId` | string | yes |  | Phone Number. The WhatsApp number that sends the message. A value the product loads from the provider, such as an id; write the value itself. |
| `to` | string | yes |  | Recipient Phone Number. The person's WhatsApp number, with country code. |
| `bodyText` | string | yes |  | Message. Shown above the buttons. |
| `buttons` | array | yes |  | Buttons. Up to 3 buttons. Each item: { `id`, `title` }. |
| `footerText` | string | no |  | Footer. Small grey text under the message. |

### `send_list_message`

**Send List Message.** Sends an interactive WhatsApp list message: a tap-to-open button reveals selectable rows grouped into sections. Use when the recipient must choose from more options than fit in reply buttons (the 3-button limit). Each row needs an id and title; rows are passed as a JSON array per section. Each call delivers a new message, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `businessAccountId` | string | yes |  | Business Account ID. Your WhatsApp Business Account ID, shown in the Kapso dashboard. |
| `phoneNumberId` | string | yes |  | Phone Number. The WhatsApp number that sends the message. A value the product loads from the provider, such as an id; write the value itself. |
| `to` | string | yes |  | Recipient Phone Number. The person's WhatsApp number, with country code. |
| `bodyText` | string | yes |  | Message. Shown above the list button. |
| `buttonText` | string | yes |  | Button Text. Opens the list. Up to 20 characters. |
| `sections` | array | yes |  | Sections. Groups of rows the person can pick from. Each item: { `title`?, `rows` }. |
| `headerText` | string | no |  | Header. Bold text above the message. |
| `footerText` | string | no |  | Footer. Small grey text under the message. |

### `send_image`

**Send Image.** Sends an image to a WhatsApp recipient, optionally with a caption. Supply the image either as a public URL or as the media ID of a previously uploaded file (use one or the other). Each call delivers a new message, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `businessAccountId` | string | yes |  | Business Account ID. Your WhatsApp Business Account ID, shown in the Kapso dashboard. |
| `phoneNumberId` | string | yes |  | Phone Number. The WhatsApp number that sends the message. A value the product loads from the provider, such as an id; write the value itself. |
| `to` | string | yes |  | Recipient Phone Number. The person's WhatsApp number, with country code. |
| `imageUrl` | string | no |  | Image URL. A public link to the image. Leave empty to use a Media ID. |
| `imageId` | string | no |  | Media ID. ID of a file already uploaded to WhatsApp. Use instead of the URL. |
| `caption` | string | no |  | Caption. Text shown under the image. |

### `send_video`

**Send Video.** Sends a video to a WhatsApp recipient, optionally with a caption. Supply the video either as a public URL or as the media ID of a previously uploaded file (use one or the other). Each call delivers a new message, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `businessAccountId` | string | yes |  | Business Account ID. Your WhatsApp Business Account ID, shown in the Kapso dashboard. |
| `phoneNumberId` | string | yes |  | Phone Number. The WhatsApp number that sends the message. A value the product loads from the provider, such as an id; write the value itself. |
| `to` | string | yes |  | Recipient Phone Number. The person's WhatsApp number, with country code. |
| `videoUrl` | string | no |  | Video URL. A public link to the video. Leave empty to use a Media ID. |
| `videoId` | string | no |  | Media ID. ID of a file already uploaded to WhatsApp. Use instead of the URL. |
| `caption` | string | no |  | Caption. Text shown under the video. |

### `send_audio`

**Send Audio.** Sends an audio file to a WhatsApp recipient. Supply the audio either as a public URL or as the media ID of a previously uploaded file (use one or the other). Each call delivers a new message, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `businessAccountId` | string | yes |  | Business Account ID. Your WhatsApp Business Account ID, shown in the Kapso dashboard. |
| `phoneNumberId` | string | yes |  | Phone Number. The WhatsApp number that sends the message. A value the product loads from the provider, such as an id; write the value itself. |
| `to` | string | yes |  | Recipient Phone Number. The person's WhatsApp number, with country code. |
| `audioUrl` | string | no |  | Audio URL. A public link to the audio file. Leave empty to use a Media ID. |
| `audioId` | string | no |  | Media ID. ID of a file already uploaded to WhatsApp. Use instead of the URL. |

### `send_document`

**Send Document.** Sends a document (e.g. PDF) to a WhatsApp recipient, optionally with a display filename and caption. Supply the document either as a public URL or as the media ID of a previously uploaded file (use one or the other). Each call delivers a new message, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `businessAccountId` | string | yes |  | Business Account ID. Your WhatsApp Business Account ID, shown in the Kapso dashboard. |
| `phoneNumberId` | string | yes |  | Phone Number. The WhatsApp number that sends the message. A value the product loads from the provider, such as an id; write the value itself. |
| `to` | string | yes |  | Recipient Phone Number. The person's WhatsApp number, with country code. |
| `documentUrl` | string | no |  | Document URL. A public link to the document. Leave empty to use a Media ID. |
| `documentId` | string | no |  | Media ID. ID of a file already uploaded to WhatsApp. Use instead of the URL. |
| `filename` | string | no |  | File Name. The name the recipient sees. |
| `caption` | string | no |  | Caption. Text shown under the document. |

### `send_sticker`

**Send Sticker.** Sends a WebP sticker to a WhatsApp recipient. Supply the sticker either as a public URL or as the media ID of a previously uploaded file (use one or the other). Each call delivers a new message, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `businessAccountId` | string | yes |  | Business Account ID. Your WhatsApp Business Account ID, shown in the Kapso dashboard. |
| `phoneNumberId` | string | yes |  | Phone Number. The WhatsApp number that sends the message. A value the product loads from the provider, such as an id; write the value itself. |
| `to` | string | yes |  | Recipient Phone Number. The person's WhatsApp number, with country code. |
| `stickerUrl` | string | no |  | Sticker URL. A public link to the WebP sticker. Leave empty to use a Media ID. |
| `stickerId` | string | no |  | Media ID. ID of a file already uploaded to WhatsApp. Use instead of the URL. |

### `send_location`

**Send Location.** Sends a geographic location (latitude and longitude, optionally with a name and address) to a WhatsApp recipient as a map pin. Use to share a place; to ask the recipient for their own location instead, use Request User Location. Each call delivers a new message, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `businessAccountId` | string | yes |  | Business Account ID. Your WhatsApp Business Account ID, shown in the Kapso dashboard. |
| `phoneNumberId` | string | yes |  | Phone Number. The WhatsApp number that sends the message. A value the product loads from the provider, such as an id; write the value itself. |
| `to` | string | yes |  | Recipient Phone Number. The person's WhatsApp number, with country code. |
| `latitude` | number | yes |  | Latitude. Between -90 and 90. |
| `longitude` | number | yes |  | Longitude. Between -180 and 180. |
| `name` | string | no |  | Location Name. Shown in bold above the address. |
| `address` | string | no |  | Address. Shown under the location name. |

### `request_user_location`

**Request User Location.** Sends an interactive prompt asking a WhatsApp user to share their current location, with a body text explaining the request. Use to collect a location from the recipient; to share a location you already have, use Send Location instead. Each call delivers a new request message, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `businessAccountId` | string | yes |  | Business Account ID. Your WhatsApp Business Account ID, shown in the Kapso dashboard. |
| `phoneNumberId` | string | yes |  | Phone Number. The WhatsApp number that sends the message. A value the product loads from the provider, such as an id; write the value itself. |
| `to` | string | yes |  | Recipient Phone Number. The person's WhatsApp number, with country code. |
| `bodyText` | string | yes |  | Message. Shown above the Send Location button. |

### `send_contact`

**Send Contact.** Sends a vCard-style contact card to a WhatsApp recipient. Only the contact full name is required; phone, email, and company are optional. Each call delivers a new message, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `businessAccountId` | string | yes |  | Business Account ID. Your WhatsApp Business Account ID, shown in the Kapso dashboard. |
| `phoneNumberId` | string | yes |  | Phone Number. The WhatsApp number that sends the message. A value the product loads from the provider, such as an id; write the value itself. |
| `to` | string | yes |  | Recipient Phone Number. The person's WhatsApp number, with country code. |
| `formattedName` | string | yes |  | Full Name. The name shown on the contact card. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `phone` | string | no |  | Phone. With country code. |
| `email` | string | no |  | Email. |
| `company` | string | no |  | Company. |

### `send_reaction`

**Send Reaction.** Adds an emoji reaction to a specific WhatsApp message identified by its message ID; passing an empty emoji removes the existing reaction. Use to acknowledge or respond to a message without sending a full reply. Requires the target message ID. Mutates the message reaction state on each call, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `businessAccountId` | string | yes |  | Business Account ID. Your WhatsApp Business Account ID, shown in the Kapso dashboard. |
| `phoneNumberId` | string | yes |  | Phone Number. The WhatsApp number that sends the message. A value the product loads from the provider, such as an id; write the value itself. |
| `to` | string | yes |  | Recipient Phone Number. The person's WhatsApp number, with country code. |
| `messageId` | string | yes |  | Message ID. The ID of the message to react to. It starts with wamid. |
| `emoji` | string | no |  | Emoji. One emoji. Leave empty to remove your reaction. |

### `mark_as_read`

**Mark Message as Read.** Marks a specific incoming WhatsApp message as read (showing blue ticks to the sender), identified by its message ID. Use after processing a received message to update its read receipt. Requires the target message ID. This mutates message state via an API call, so it is treated as not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `businessAccountId` | string | yes |  | Business Account ID. Your WhatsApp Business Account ID, shown in the Kapso dashboard. |
| `phoneNumberId` | string | yes |  | Phone Number. The WhatsApp number that sends the message. A value the product loads from the provider, such as an id; write the value itself. |
| `messageId` | string | yes |  | Message ID. The ID of the received message. It starts with wamid. |

### `send_template_message`

**Send Template Message.** Sends a pre-approved WhatsApp template message, substituting values into named header, body, and button parameters. Use this to initiate conversations outside the 24-hour customer service window, where free-form text (Send Text Message) is not allowed; the template must already be approved for the business account. Supports text/image/video/document/location headers and quick-reply, URL, OTP, and flow buttons. Each call delivers a new message, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `businessAccountId` | string | yes |  | Business Account ID. Your WhatsApp Business Account ID, shown in the Kapso dashboard. |
| `phoneNumberId` | string | yes |  | Phone Number. The WhatsApp number that sends the message. A value the product loads from the provider, such as an id; write the value itself. |
| `to` | string | yes |  | Recipient Phone Number. The person's WhatsApp number, with country code. |
| `template` | string | yes |  | Template. An approved template from this business account. A value the product loads from the provider, such as an id; write the value itself. |
| `headerType` | string | no | `"none"` | Header Type. The header your template has. Fill only the fields for that type. One of `"none"`, `"text"`, `"image"`, `"video"`, `"document"`, `"location"`. |
| `headerTextParameters` | array | no |  | Text Parameters. For Text headers: the value for the header's parameter. Each item: { `parameterName`, `text` }. |
| `headerMediaUrl` | string | no |  | Media URL. For Image, Video and Document headers: a public link. |
| `headerMediaFilename` | string | no |  | File Name. For Document headers: the name the recipient sees. |
| `headerLocationLatitude` | number | no |  | Latitude. For Location headers. |
| `headerLocationLongitude` | number | no |  | Longitude. For Location headers. |
| `headerLocationName` | string | no |  | Location Name. For Location headers. |
| `headerLocationAddress` | string | no |  | Address. For Location headers. |
| `bodyParameters` | array | no |  | Body Parameters. A value for each named parameter in the template body. Each item: { `parameterName`, `text` }. |
| `buttonParameters` | array | no |  | Button Parameters. Values for the template buttons that need one. Each item: { `subType`, `index`, `value`?, `flowToken`?, `flowActionData`? }. |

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
