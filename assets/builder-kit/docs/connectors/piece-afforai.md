# Afforai

Helps you search, summarize, and translate knowledge from hundreds of documents to help you produce trustworthy research.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-afforai'
```

Categories: ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To get your API key:
> 1. Log in to your Afforai account.
> 2. Open **API** in the left panel.
> 3. Copy the API key shown at the top right.

## Actions

### `afforai_ask_chatbot`

**Ask Chatbot.** Sends a conversation history to a specific Afforai chatbot (identified by its Chatbot/session ID) and returns an AI-generated reply grounded in that chatbot's documents. Choose this to query an existing knowledge base rather than to manage documents. Optionally enable deeper document search and/or live Google search to broaden sources. Not idempotent: each call produces a fresh, potentially different completion. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sessionID` | string | yes |  | Chatbot ID. Find it in Afforai under the chatbot's Actions menu > Settings. |
| `history` | array | yes |  | Chat History. One row per message, oldest first. Each item: { `role`, `content` }. |
| `powerful` | boolean | no | `false` | Deep File Search. Search the chatbot's files more thoroughly before answering. |
| `google` | boolean | no | `false` | Google Search. Also look for answers on Google, not only in the chatbot's files. |
