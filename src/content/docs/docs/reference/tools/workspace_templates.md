---
title: "workspace_templates toolset reference"
description: "All 3 tools of the workspace_templates toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `workspace_templates__find`

Find WorkspaceTemplate rows by a predicate, across the templates you may read.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `workspace_templates__get_access`

Show who a workspace template is shared with, as far as the caller may see it.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `workspace_templates__put_access`

Set who a workspace template is shared with (owners only).

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |
