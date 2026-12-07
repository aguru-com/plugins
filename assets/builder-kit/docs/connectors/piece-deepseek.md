# DeepSeek

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-deepseek'
```

Categories: ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To get your API key:
> 1. Sign in at [platform.deepseek.com/api_keys](https://platform.deepseek.com/api_keys).
> 2. Click **Create new API key**, name it, and copy the key (it starts with `sk-`).

## Actions

### `ask_deepseek`

**Ask DeepSeek.** Sends a question to a DeepSeek chat model and returns the generated text, with optional sampling controls and a text-or-JSON response format (JSON mode also requires instructing the model to emit JSON in the prompt); it runs stateless by default, or keeps conversation history across runs and flows when a memory key is set. It is the only action this piece exposes, so use it for any DeepSeek completion and pick a different vendor piece when the model must not be DeepSeek. Requires a model, a question, and a maximum token count; not idempotent: each call produces a fresh completion and, when a memory key is set, appends to the stored history. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model` | string | yes | `"deepseek-chat"` | Model. deepseek-reasoner thinks first; chat is faster. A value the product loads from the provider, such as an id; write the value itself. |
| `maxTokens` | number | yes | `4096` | Maximum Tokens. Longest reply in tokens, about 4 characters each. |
| `responseFormat` | string | yes | `"text"` | Response Format. JSON also needs the question to ask for JSON. One of `"text"`, `"json_object"`. |
| `prompt` | string | yes |  | Question. What you want the model to answer or do. |
| `memoryKey` | string | no |  | Conversation Memory ID. Runs that share this ID continue one conversation. Empty: no memory. |
| `temperature` | number | no | `1` | Temperature. From 0 to 2. Lower is more focused, higher is more varied. |
| `topP` | number | no | `1` | Top P. From 0 to 1. Adjust this or Temperature, not both. |
| `frequencyPenalty` | number | no | `0` | Frequency Penalty. From -2 to 2. Higher values make repeated lines less likely. |
| `presencePenalty` | number | no | `0` | Presence Penalty. From -2 to 2. Higher values steer the reply toward new topics. |
| `roles` | JSON | no | `[{"role":"system","content":"You are a helpful assistant."}]` | Roles. Messages sent before the question, such as a system instruction. |
