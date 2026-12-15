---
title: "misc toolset reference"
description: "All 5 tools of the misc toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `misc__calculate`

Evaluate an arithmetic expression safely: +, -, *, /, //, %, **, parentheses, unary +/-, the math functions abs, round, min, max, pow, sqrt, log, log2, log10, exp, sin, cos, tan, asin, acos, atan, floor and ceil, and the constants pi, e and tau.

| Field | Type | Required | Description |
|---|---|---|---|
| `expression` | string | yes | Arithmetic expression. |

## `misc__get_datetime`

Return the current date and time as ISO 8601 with the Unix epoch, in the requested timezone.

| Field | Type | Required | Description |
|---|---|---|---|
| `timezone` | string | no | IANA timezone name (e. |

## `misc__hash`

Compute the hex digest of a string under sha256 (default), sha1, or md5.

| Field | Type | Required | Description |
|---|---|---|---|
| `input` | string | yes | String to hash. |
| `algorithm` | one of `sha256`, `sha1`, `md5` | no | Digest algorithm. |

## `misc__inform_user`

Send the human operator a one-way status message (a progress note, a heads-up) and keep going; it does not wait for a reply.

| Field | Type | Required | Description |
|---|---|---|---|
| `message` | string | yes | Message delivered to the operator. |
| `files` | array | no | Optional workspace-relative file paths to attach. |

## `misc__uuid_v4`

Generate one or more random UUIDv4 identifiers from the OS CSPRNG.

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | no | Number of UUIDv4 strings to generate (1-100, default 1). |
