# `js` block

Runs a snippet in an isolated V8 heap (32 MB, 5 s). Its `return` lands in
`ctx[out]`.

```yaml
- id: build-payload
  type: js
  with:
    code: |
      return ctx.params.items.map((it) => ({ id: it.id, name: it.name.trim() }));
  out: payload
```

- **Globals:** `ctx` (a copy), `params` (alias of `ctx.params`), `config`,
  `blockPath`, `crypto`. Nothing else from ctx is a global.
- **Only standard JavaScript built-ins** (`JSON`, `Math`, `Date`, `Intl`, …)
  beyond those. No `fetch`, timers, `require` or `import`, and no network or
  filesystem; use `http` or a dedicated block. `console` exists but discards
  its output: log through a `log` block or return the value.
- **The body is synchronous:** `await` is a syntax error, since an unsettled
  promise would outlive the 5 s limit. Return plain data; a promise, function
  or class instance cannot be copied out and fails the block.
- Non-deterministic calls (`Math.random()`, `Date.now()`) are fine: the
  result is recorded once and replayed.
- No workflow KV: read and write state with a [`kv` block](../yaml.md#kv) before or
  after, passing values through `ctx`.
- `blockPath` is this block's runtime path, branch tokens and loop suffixes
  included ([paths](../paths.md)). Use it to key per-position data instead of
  hard-coding a path. It changes when the block moves, so never persist it as
  an identifier across definition versions.

```yaml
- id: mark-attempt
  type: js
  with:
    code: |
      return { key: `${blockPath}:attempted` };
  out: attempt
```

## Crypto

The immutable `crypto` facade calls Node's standard cryptography inside the
activity. All methods return synchronously to the snippet; no Node module,
key object or host reference is exposed. This is a restricted API, not the
Node `crypto` module or Web Crypto API. Text and literal keys use UTF-8;
digest, HMAC, UUID and random-byte results are strings, comparisons are booleans.

| Method                                         | Result                                                                                                                                                              |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `crypto.hash(algorithm, text, encoding?)`      | Digest of the supplied text.                                                                                                                                        |
| `crypto.hmac(algorithm, key, text, encoding?)` | HMAC using a literal string key or `{ credential: "name-or-id" }`.                                                                                                  |
| `crypto.randomUUID()`                          | Cryptographically random UUID v4.                                                                                                                                   |
| `crypto.randomBytes(length, encoding?)`        | Cryptographically random bytes, encoded as a string.                                                                                                                |
| `crypto.timingSafeEqual(a, b)`                 | Compares the strings' UTF-8 bytes with Node's constant-time comparison when lengths match; returns `false` for different byte lengths. Length itself is not hidden. |

Algorithms are `sha256`, `sha384` and `sha512`. Output encoding is `hex`
(default) or `base64`. Each text/key argument is limited to 1 MiB of UTF-8;
random byte length is an integer from 0 to 65,536. Inputs are not coerced.
Invalid arguments and credential failures fail the JS block non-retryably,
without including credential-service responses in the error.

Use a credential reference for a stored HMAC key: it resolves under the run's
organization inside the activity, and only the digest enters the isolate.
A literal key in code or context is already part of workflow history.

```js
const key = crypto.hash('sha256', JSON.stringify(params.identity));
const signature = crypto.hmac('sha256', { credential: 'webhook-key' }, params.body, 'base64');
return { key, signature };
```

Completed activity results replay unchanged. An activity retry can generate
different random values or resolve a rotated credential. Use hashes of stable
business identities for keys that must survive replacement executions.
Deploy workers exposing this facade before importing definitions that use it.

## Output

The value the code returns.

## On failure

A throw, a syntax error, or the 5 s / 32 MB limit fails at once, without retry (`JsUserCodeError`, with the line and column).

## Fields accepted by the engine

Generated from the engine schema. The common fields `id`, `type`, `label`, `out` and `if` are in [the index](README.md). A `string` alternative on a structured field is a whole `${...}` expression that resolves to that structure.

`with` fields:

| Field | Type | Required | Default |
| --- | --- | --- | --- |
| `code` | string | yes |  |


## Used in

[02-http-sync](../../templates/02-http-sync/README.md), [05-record-request](../../templates/05-record-request/README.md), [06-scheduled-sweep](../../templates/06-scheduled-sweep/README.md)
