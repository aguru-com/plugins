# re:tune

Everything you need to transform your business with AI, from custom chatbots to autonomous agents.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-retune'
```

Categories: ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> To connect re:tune:
> 1. Open [your chatbots](https://retune.so/chats) and click the chatbot to use.
> 2. Copy the **Chat ID** from the page address: in `https://retune.so/chat/abc-123/` it is `abc-123`.
> 3. Go to [Settings](https://retune.so/settings), scroll to **re:tune API Keys** and copy your key.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. In the chatbot's address: retune.so/chat/<Chat ID>/. |
| `apiKey` | string | yes |  | API Key. Under re:tune API Keys in your re:tune settings. |

## Actions

### `ask_chatbot`

**Ask Chatbot.** Sends a user message to an existing re:tune chatbot conversation thread and returns the bot's generated reply. Use this to interact with a configured re:tune chatbot; requires both a thread ID (a conversation context that must already exist) and the message text. Not idempotent — each call appends a turn to the thread and produces a fresh AI response. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `thread` | string | yes |  | Thread. The conversation in your chatbot to post the message to. A value the product loads from the provider, such as an id; write the value itself. |
| `message` | string | yes |  | Message. What to ask the chatbot. |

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
