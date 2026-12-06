---
title: "channels toolset reference"
description: "All 3 tools of the channels toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `channels__find`

Find Channel rows matching a predicate, with pagination.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `channels__get_access`

Show who a channel is shared with, as the caller may see it.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `channels__put_access`

Replace who a channel is shared with; owners only.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |
