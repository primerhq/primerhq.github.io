---
title: "secrets toolset reference"
description: "All 4 tools of the secrets toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `secrets__find`

Find the secret rows matching a predicate, paged; every row serves the mask and fingerprint, never the value.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `secrets__get`

Read one secret row by its id, with the value masked.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `secrets__get_access`

Read the sharing of a secret row: its owners, its grants and its public flag.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `secrets__put_access`

Replace the sharing of a secret row in full: its owners, its per-user grants and its public flag.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |
