---
title: "toolsets toolset reference"
description: "All 8 tools of the toolsets toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `toolsets__find`

Find Toolset rows by a predicate, across the rows you may read.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `toolsets__get_access`

Read who a toolset is shared with: its owners, grants, public flag and the caller's own level.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `toolsets__get_toolset_with_builtin_shim`

Get one toolset by id, built-in (synthesised) or user-defined (from storage).

| Field | Type | Required | Description |
|---|---|---|---|
| `toolset_id` | string | yes | Toolset id |

## `toolsets__invalidate_toolset_provider`

Drop the cached provider of one toolset so its next call rebuilds from the stored row.

| Field | Type | Required | Description |
|---|---|---|---|
| `toolset_id` | string | yes | Toolset id |

## `toolsets__list_builtin_toolsets`

List the built-in toolsets an agent can bind, with each card's label, tagline and availability.

(no input)

## `toolsets__put_access`

Change who a toolset is shared with (owners only): replace its whole sharing state.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |

## `toolsets__toolset_runtime`

Runtime facts about a toolset: its isolation level, container isolation, runner image and derived tools.

| Field | Type | Required | Description |
|---|---|---|---|
| `toolset_id` | string | yes | Toolset id |

## `toolsets__validate_python_source`

Dry-run a python toolset's candidate source: what it would register, and what is wrong with it, without saving it.

| Field | Type | Required | Description |
|---|---|---|---|
| `toolset_id` | string | yes | Toolset id |
| `body` | ValidatePythonSourceBody | yes | - |
