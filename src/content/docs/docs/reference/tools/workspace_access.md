---
title: "workspace_access toolset reference"
description: "All 2 tools of the workspace_access toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `workspace_access__get_access`

Show who a workspace is shared with, as far as the caller may see it.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `workspace_access__put_access`

Set who a workspace is shared with (owners only).

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |
