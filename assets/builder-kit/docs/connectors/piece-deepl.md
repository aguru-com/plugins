# DeepL

AI-powered language translation

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-deepl'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> To get your DeepL API key:
>
> 1. Log in to your DeepL account.
> 2. Open **API Keys** at https://www.deepl.com/your-account/keys
> 3. Copy a key and paste it below.
>
> Free plan keys end in `:fx`.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `key` | string | yes |  | API Key. Found under API Keys in your DeepL account. |
| `type` | string | yes |  | Plan. The plan your key belongs to; Free keys end in :fx. One of `"free"`, `"paid"`. |

## Actions

### `translate_text`

**Translate Text.** Translates a block of plain text into a target language using DeepL's neural machine translation. Source language is auto-detected unless explicitly set, and an optional glossary, formality level, and XML/HTML tag handling can be supplied. Choose this to translate natural-language content; the target language is required. Idempotent: re-translating the same text with the same settings yields the same result and creates no resource. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | string | yes |  | Text. The text to translate; set Tag Handling if it contains HTML or XML. |
| `source_lang` | string | no |  | Source Language. Empty: DeepL detects the language. One of `"BG"`, `"CS"`, `"DA"`, `"DE"`, `"EL"`, `"EN"`, `"ES"`, `"ET"`, `"FI"`, `"FR"`, `"HU"`, `"ID"`, `"IT"`, `"JA"`, `"KO"`, `"LT"`, `"LV"`, `"NB"`, `"NL"`, `"PL"`, `"PT"`, `"RO"`, `"RU"`, `"SK"`, `"SL"` and 4 more. |
| `target_lang` | string | yes |  | Target Language. English and Portuguese have regional variants. One of `"BG"`, `"CS"`, `"DA"`, `"DE"`, `"EL"`, `"EN-GB"`, `"EN-US"`, `"ES"`, `"ET"`, `"FI"`, `"FR"`, `"HU"`, `"ID"`, `"IT"`, `"JA"`, `"KO"`, `"LT"`, `"LV"`, `"NB"`, `"NL"`, `"PL"`, `"PT-BR"`, `"PT-PT"`, `"RO"`, `"RU"` and 6 more. |
| `formality` | string | no |  | Formality. Only some target languages support it; "if supported" never fails. One of `"default"`, `"more"`, `"less"`, `"prefer_more"`, `"prefer_less"`. |
| `glossary_id` | string | no |  | Glossary ID. Get it via a Custom API Call to /glossaries; needs a Source Language. |
| `preserve_formatting` | string | no |  | Preserve Formatting. Yes keeps punctuation and casing as written. One of `true`, `false`. |
| `split_sentences` | string | no |  | Split Sentences. Empty: on punctuation and new lines (punctuation only for HTML). One of `"0"`, `"1"`, `"nonewlines"`. |
| `tag_handling` | string | no |  | Tag Handling. Set when the text contains XML or HTML tags. One of `"xml"`, `"html"`. |
| `outline_detection` | string | no |  | Outline Detection. XML only; set No to turn off automatic structure detection. One of `true`, `false`. |
| `non_splitting_tags` | string | no |  | Non-Splitting Tags. Comma-separated tags that never split a sentence. |
| `splitting_tags` | string | no |  | Splitting Tags. Comma-separated tags that always start a new sentence. |
| `ignore_tags` | string | no |  | Ignored Tags. Comma-separated tags whose content is not translated. |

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
