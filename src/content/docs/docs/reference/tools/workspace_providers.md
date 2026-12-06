---
title: "workspace_providers toolset reference"
description: "All 4 tools of the workspace_providers toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `workspace_providers__find`

Find WorkspaceProvider rows by a predicate.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `workspace_providers__get_access`

Show who may use a workspace provider: its sharing, as far as the caller may see it.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `workspace_providers__put_access`

Set the use grants on a workspace provider (admins only in effect).

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |

## `workspace_providers__update`

Replace a WorkspaceProvider row in full: the body is the new row.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | object | yes | WorkspaceProvider body |
