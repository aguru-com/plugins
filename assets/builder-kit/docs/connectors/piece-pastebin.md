# Pastebin

Simple and secure text sharing

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-pastebin'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> Here are the simple steps to get your credentials:
>
> 1. Make an account, If you don't have one yet.
> 2. Go to **https://pastebin.com/doc_api**.
> 3. Copy your unique Developer API Key and paste it.
> 4. Provide your username and password if you want to create **private pastes** under your account.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `token` | string | yes |  | Developer Key. |
| `username` | string | no |  | Username. |
| `password` | string | no |  | Password. |

## Actions

### `create_paste`

**Create Paste.** Creates a new Pastebin paste from the given text content, returning its id and URL. Use to publish or share a snippet; optionally set a syntax format, name, expiry, privacy (public/unlisted/private), and folder. Not idempotent — each call creates a separate paste even with identical content. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `content` | string | yes |  | Content. |
| `format` | string | no |  | Format. One of `"4cs"`, `"6502acme"`, `"6502kickass"`, `"6502tasm"`, `"abap"`, `"actionscript"`, `"actionscript3"`, `"ada"`, `"aimms"`, `"algol68"`, `"apache"`, `"applescript"`, `"apt_sources"`, `"arduino"`, `"arm"`, `"asm"`, `"asp"`, `"asymptote"`, `"autoconf"`, `"autohotkey"`, `"autoit"`, `"avisynth"`, `"awk"`, `"bascomavr"`, `"bash"` and 241 more. |
| `name` | string | no |  | Name. |
| `privacy` | string | no |  | Privacy. One of `"0"`, `"1"`, `"2"`. |
| `expiry` | string | no |  | Expiry. One of `"N"`, `"10M"`, `"1H"`, `"1D"`, `"1W"`, `"2W"`, `"1M"`, `"6M"`, `"1Y"`. |
| `folder` | string | no |  | Folder. |

Output fields:

- `id`: Paste Key
- `url`: Paste URL (url)

### `get_paste_content`

**Get Paste Content.** Fetches the raw text content of an existing Pastebin paste by its paste ID. Use to read back a snippet you have the ID for; private pastes require account credentials on the connection. Idempotent — a read-only lookup with no side effect. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `paste_id` | string | yes |  | Paste ID. |

Output fields:

- `content`: Content

### `pastebin_list_pastes`

**List Pastes.** Lists the connected account's own pastes, oldest first (Pastebin's order, so a limit keeps the oldest ones), with each paste's key, title, URL, format, privacy, expiry, size and hits. Use it to find the paste key that Get Paste Content and Delete Paste take. Needs the username and password on the connection. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. How many pastes to return, 1 to 1000. Defaults to 50. |

Output fields:

- `pastes`: Pastes
- `pastes[].paste_key`: Paste Key
- `pastes[].paste_title`: Title
- `pastes[].paste_url`: URL (url)
- `pastes[].paste_date`: Created At (Unix Seconds)
- `pastes[].paste_expire_date`: Expires At (Unix Seconds, 0 Never)
- `pastes[].paste_private`: Privacy (0 Public, 1 Unlisted, 2 Private)
- `pastes[].paste_format_short`: Format
- `pastes[].paste_format_long`: Format Name
- `pastes[].paste_size`: Size (Bytes)
- `pastes[].paste_hits`: Hits
- `count`: Count (number)

### `pastebin_delete_paste`

**Delete Paste.** Permanently deletes one of the connected account's own pastes by its paste key; it can't be undone. Get the key from List Pastes or Create Paste. Needs the username and password on the connection. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pasteKey` | string | yes |  | Paste Key. The paste key, from List Pastes or Create Paste. |

Output fields:

- `paste_key`: Paste Key
- `message`: Message

### `pastebin_get_account_details`

**Get Account Details.** Gets the connected Pastebin account's username, email, account type (0 free, 1 PRO) and its default paste format, privacy (0 public, 1 unlisted, 2 private) and expiry. Use it to match Create Paste to the user's own defaults. Needs the username and password on the connection. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `user_name`: Username
- `user_email`: Email (email)
- `user_account_type`: Account Type (0 Free, 1 PRO)
- `user_format_short`: Default Format
- `user_expiration`: Default Expiry
- `user_private`: Default Privacy (0 Public, 1 Unlisted, 2 Private)
- `user_avatar_url`: Avatar URL (url)
- `user_website`: Website
- `user_location`: Location
