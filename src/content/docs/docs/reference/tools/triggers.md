---
title: "triggers toolset reference"
description: "All 3 tools of the triggers toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `triggers__get_access`

Show who a trigger is shared with, as the caller may see it.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `triggers__put_access`

Replace who a trigger is shared with; owners only.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |

## `triggers__rotate_token`

Rotate the capability token of a webhook trigger; the caller must hold owner on it.

| Field | Type | Required | Description |
|---|---|---|---|
| `trigger_id` | string | yes | - |
