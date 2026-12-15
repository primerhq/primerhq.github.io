---
title: "ssp toolset reference"
description: "All 2 tools of the ssp toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `ssp__get_access`

Show who may use this semantic-search provider: its use grants and your own level on it.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `ssp__put_access`

Set who may use this semantic-search provider: replace its use grants in full.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |
