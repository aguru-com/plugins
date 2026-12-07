# XML

Extensible Markup Language for storing and transporting data

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-xml'
```

Categories: CORE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

None.

## Actions

### `convert-json-to-xml`

**Convert JSON to XML.** Serializes a JSON object or array into an XML string, optionally prepending an XML declaration header and rendering the values under one designated key as tag attributes instead of child elements. Prefer Create XML for new work: this action merges list items into one element and does not read the "@_" attribute keys or "#text" that Convert XML to JSON returns. For the opposite direction use Convert XML to JSON. Requires valid JSON input, and attributes are only emitted for the nested key named by the attribute field (defaults to "attr"); deterministic and idempotent.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `json` | JSON | yes |  | JSON. List items merge into one element; Create XML keeps them apart. |
| `attributes_key` | string | no |  | Attributes Key. Values under this key become tag attributes. Defaults to "attr". |
| `header` | boolean | no |  | Include XML Declaration. Start the output with <?xml version="1.0" encoding="UTF-8"?>. |

### `convert-xml-to-json`

**Convert XML to JSON.** Parses an XML string into a JSON structure, in either of two modes: keep tag attributes (surfaced as "@_"-prefixed keys) or ignore attributes and keep element text only. Numeric-looking text is converted to numbers unless Keep Leading Zeros is on, in which case zero-prefixed values such as ZIP codes and IDs stay strings. Use it to make an XML payload from an HTTP response, webhook body, or RSS/SOAP feed addressable by later steps; for the opposite direction use Create XML, which accepts this output as-is. Requires a well-formed XML string passed as text, and the XML declaration is always dropped; read-only and idempotent.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `xml` | string | yes |  | XML. The XML text to convert, such as an HTTP response body. |
| `ignoreAttributes` | boolean | no | `false` | Ignore Attributes. Drop tag attributes. When off, id="42" becomes "@_id": "42". |
| `keepLeadingZeros` | boolean | no | `true` | Keep Leading Zeros. Keep values like "02134" as text instead of turning them into 2134. |

### `create-xml`

**Create XML.** Builds a well-formed XML string from a JSON object or array: each key becomes an element, each array item becomes a repeated element with the same name, keys prefixed "@_" become attributes of their parent element (including namespace declarations such as "@_xmlns:soap"), "#text" sets the text of an element that also has attributes, and "#cdata" writes a CDATA section. This is the same JSON shape that Convert XML to JSON returns, so the two actions round-trip. Use it to produce a SOAP envelope, legacy API payload, RSS feed, sitemap or file body; prefer it over Convert JSON to XML, which merges list items into one element. A top-level array or several top-level keys are wrapped in one root element ("root" unless Root Element is set). Fails with the offending key and line number when a key is not a valid XML name, and fails when the JSON is nested more than 100 levels deep. Deterministic and idempotent.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `json` | JSON | yes |  | JSON. The JSON to turn into XML, using the keys explained above. |
| `rootElement` | string | no |  | Root Element. Wraps everything in one element. Empty: "root" for lists or many keys. |
| `listItemElement` | string | no |  | List Item Element. Name of each item when the JSON is a list. Empty: "item". |
| `prettyPrint` | boolean | no | `false` | Pretty Print. Put each element on its own line; text content is never changed. |
| `includeDeclaration` | boolean | no | `false` | Include XML Declaration. Start the output with <?xml version="1.0" encoding="UTF-8"?>. |
| `selfCloseEmptyElements` | boolean | no | `false` | Self-Close Empty Elements. Write empty values as <tag/> instead of <tag></tag>. |
| `attributePrefix` | string | no |  | Attribute Prefix. Keys starting with this become attributes. Defaults to "@_". |
| `textKey` | string | no |  | Text Key. Key for the text of an element with attributes. Defaults to "#text". |
| `cdataKey` | string | no |  | CDATA Key. Key written as CDATA, so it is not escaped. Defaults to "#cdata". |
