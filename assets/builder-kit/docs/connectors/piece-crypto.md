# Crypto

Hash, sign and encode text, encrypt files and generate passwords

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-crypto'
```

Categories: CORE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

None.

## Actions

### `hash-text`

**Text to Hash.** Computes a one-way cryptographic digest of a text string as a hex value, with the algorithm chosen from MD5, SHA256, SHA512 or SHA3-512. Pick this for checksums, fingerprints or de-duplication keys; use Generate HMAC Signature when the digest must be keyed with a shared secret, and Base64 Encode when you need reversible encoding instead of a hash. Requires the text plus an algorithm; pure computation and idempotent, since identical input always yields the same digest.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `method` | string | yes | `"sha256"` | Algorithm. SHA256 suits most uses. MD5 is fast but not secure. One of `"md5"`, `"sha256"`, `"sha512"`, `"sha3-512"`. |
| `text` | string | yes |  | Text. The text to hash. The same text always gives the same hash. |

### `hmac-signature`

**Generate HMAC Signature.** Computes a keyed HMAC digest of a text string with a secret key, selecting the hash algorithm and how the secret key itself is interpreted (UTF-8, hex or base64). Pick this to sign or verify webhook payloads and API requests that use a shared secret; use Text to Hash for an unkeyed digest and Generate RSA Signature for asymmetric private-key signing. The secret-key encoding must match how the key was issued or the signature will not match; pure computation and idempotent.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `secretKey` | string | yes |  | Secret Key. The secret shared with the service that checks the signature. |
| `secretKeyEncoding` | string | yes | `"utf-8"` | Secret Key Encoding. Use UTF-8 for a plain text key. A wrong choice breaks the signature. One of `"utf-8"`, `"hex"`, `"base64"`. |
| `method` | string | yes | `"sha256"` | Algorithm. Use the algorithm the receiving service expects. One of `"md5"`, `"sha256"`, `"sha512"`. |
| `text` | string | yes |  | Text. The exact text to sign, such as a request body. |
| `outputEncoding` | string | no | `"hex"` | Output Encoding. How the signature is written. Hex if left empty. One of `"hex"`, `"base64"`. |

### `rsa-signature`

**Generate RSA Signature.** Signs a text payload with an RSA private key in PEM format (PKCS#1 or PKCS#8), hashing with SHA-256, SHA-384 or SHA-512. Pick this for asymmetric request signing where the verifier holds only the public key; use Generate HMAC Signature when both sides share one symmetric secret, and Text to Hash for a plain unkeyed digest. Requires the private key plus its passphrase if the key is encrypted; signing uses deterministic PKCS#1 v1.5 padding, so it is idempotent.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `privateKey` | string | yes |  | Private Key. The RSA private key in PEM format (PKCS#1 or PKCS#8) |
| `passphrase` | string | no |  | Passphrase. Only needed if the private key is encrypted. |
| `method` | string | yes | `"sha256"` | Algorithm. Use the algorithm the receiving service expects. One of `"sha256"`, `"sha384"`, `"sha512"`. |
| `text` | string | yes |  | Text. The exact text to sign, such as a request body. |
| `outputEncoding` | string | no | `"base64"` | Output Encoding. How the signature is written. Base64 if left empty. One of `"base64"`, `"hex"`. |

### `generate-password`

**Generate Password.** Generates a random password of a given length, from either an alphanumeric character set or alphanumeric plus symbols. Pick this when a flow needs a fresh secret or random token to hand to a later step; it is a value generator, not a digest, so use Text to Hash or Generate HMAC Signature to hash existing text. Length must be 256 or less; not idempotent: every call returns a different password, so capture the output once and reuse it rather than re-running.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `length` | number | yes | `16` | Length. Number of characters, up to 256. |
| `characterSet` | string | yes | `"alphanumeric"` | Character Set. Add symbols if the site accepts them. One of `"alphanumeric"`, `"alphanumeric-symbols"`. |

### `base64-decode`

**Base64 Decode.** Decodes a base64-encoded string back to plain text. Pick this to read a base64 field from an API response or header; use Base64 Encode for the opposite direction, and note that a digest from Text to Hash cannot be reversed this way. Requires a base64 text string rather than a binary file, and invalid base64 characters are silently dropped rather than raising an error; pure computation and idempotent.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | string | yes |  | Text. The base64 text to turn back into plain text. |

### `base64-encode`

**Base64 Encode.** Encodes a plain-text string into base64. Pick this when a downstream API, header or payload field requires base64 (e.g. a Basic-auth credential); use Base64 Decode to reverse it, or Text to Hash if you need a one-way digest rather than reversible encoding. Accepts a text string only, not a binary file; pure computation and idempotent.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | string | yes |  | Text. The plain text to turn into base64. |

### `openpgpEncrypt`

**OpenPGP Encrypt.** Encrypts a binary file with an OpenPGP public key in ASCII-armor format and writes out an armored .pgp file. Pick this to protect an attachment before handing it to a recipient who holds the matching private key; this piece offers no decrypt counterpart. Requires a valid armored public key, and an unreadable key is reported as a failed result rather than raising an error; not idempotent: each call derives a fresh random session key, so the same input produces different ciphertext.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | File. Only the owner of the matching private key can open it. Files are not supported; an action that needs one fails. |
| `publicKey` | string | yes |  | Public Key. The recipient's public key in ASCII armor format. |

Output fields:

- `success`: Success (boolean)
- `filename`: File Name
- `file`: Encrypted File (url)
- `error`: Error
