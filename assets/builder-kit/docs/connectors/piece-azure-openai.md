# Azure OpenAI

Powerful AI tools from Microsoft

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-azure-openai'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `endpoint` | string | yes |  | Endpoint. https://<resource name>.openai.azure.com/. |
| `apiKey` | string | yes |  | API Key. Use the Azure Portal to browse to your OpenAI resource and retrieve an API key. |

## Actions

### `ask_gpt`

**Ask GPT.** Sends a prompt to a chat model deployed on your own Azure OpenAI resource and returns the generated answer text; leave the memory key empty for a stateless one-off question, or set one to share a conversation history across runs and flows so follow-up turns keep context. Requires the Azure deployment name (your own deployment, not a public model id) and a max-tokens value, so pick this only when the workflow must run through Azure OpenAI rather than the vendor-hosted OpenAI, Anthropic, or Google Gemini pieces. Not idempotent: every call is a fresh non-deterministic billed completion, and it appends to the stored history whenever a memory key is set. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `deploymentId` | string | yes |  | Deployment Name. Find it under Deployments in Azure AI Foundry. Not the model name. |
| `maxTokens` | number | yes | `2048` | Maximum Tokens. Longest reply in tokens, about 4 characters each. |
| `prompt` | string | yes |  | Question. What you want the model to answer or do. |
| `memoryKey` | string | no |  | Conversation Memory ID. Runs that share this ID continue one conversation. Empty: no memory. |
| `temperature` | number | no | `0.9` | Temperature. From 0 to 2. Lower is more focused, higher is more varied. |
| `topP` | number | no | `1` | Top P. From 0 to 1. Adjust this or Temperature, not both. |
| `frequencyPenalty` | number | no | `0` | Frequency Penalty. From -2 to 2. Higher values make repeated lines less likely. |
| `presencePenalty` | number | no | `0.6` | Presence Penalty. From -2 to 2. Higher values steer the reply toward new topics. |
| `roles` | JSON | no | `[{"role":"system","content":"You are a helpful assistant."}]` | Roles. Messages sent before the question, such as a system instruction. |

### `custom_api_call`

**Custom API Call.** Make a custom API call to a specific endpoint. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | object | yes |  | . An object whose fields depend on other inputs; the product shows them. |
| `method` | string | yes | `"GET"` | Method. One of `"GET"`, `"POST"`, `"PATCH"`, `"PUT"`, `"DELETE"`, `"HEAD"`. |
| `headers` | object | no |  | Headers. Authorization headers are injected automatically from your connection. |
| `queryParams` | object | no |  | Query Parameters. Most Azure paths need api-version, e.g. 2024-10-21. |
| `body_type` | string | no | `"none"` | Body Type. A value the product loads from the provider, such as an id; write the value itself. |
| `body` | object | no |  | Body. An object whose fields depend on other inputs; the product shows them. |
| `response_is_binary` | boolean | no | `false` | Response is Binary. Enable for files like PDFs, images, etc. |
| `failsafe` | boolean | no |  | Return Error as Output. On a failed request, output the error instead of failing the step. |
| `timeout` | number | no |  | Timeout. Seconds to wait for a response. Empty: up to the flow limit (10 min). |
| `followRedirects` | boolean | no | `false` | Follow redirects. Follow 3xx redirects instead of returning them as the response. |
