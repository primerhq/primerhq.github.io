---
title: "crud toolset reference"
description: "All 9 tools of the crud toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `crud__create_agent`

Create a new Agent from a full entity body; the stored row is returned.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | Agent | yes | - |

## `crud__create_graph`

Create a new Graph from a full entity body; the stored row is returned.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | Graph | yes | - |

## `crud__create_python_toolset`

Register a python module as a toolset: every @primer_tool function in the source becomes a callable tool under the new toolset id.

| Field | Type | Required | Description |
|---|---|---|---|
| `toolset_id` | string | yes | Id for the new python toolset. |
| `source` | string | yes | Python module source. |
| `default_timeout_seconds` | number | no | Wall-clock ceiling for tools that declare none. |

## `crud__create_trigger`

Create a new trigger and return the created row.

| Field | Type | Required | Description |
|---|---|---|---|
| `slug` | string | yes | Unique: a lowercase letter, then lowercase letters, digits or '-' (2 to 64 characters). |
| `name` | string | yes | - |
| `description` | string | no | - |
| `config` | DelayedTriggerConfig \| ScheduledTriggerConfig \| WebhookTriggerConfig \| ChannelTriggerConfig | yes | - |
| `enabled` | boolean | no | - |

## `crud__list_python_tools`

List the tools a python toolset's stored source derives, without storing anything.

| Field | Type | Required | Description |
|---|---|---|---|
| `toolset_id` | string | yes | Id of the python toolset to inspect. |

## `crud__update_agent`

Replace an existing Agent in full; pass the id and the whole entity (it replaces, does not patch).

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | Agent | yes | - |

## `crud__update_graph`

Replace an existing Graph in full; pass the id and the whole entity (it replaces, does not patch).

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | Graph | yes | - |

## `crud__update_python_toolset_source`

Replace the source of an existing python toolset; its tools are re-derived and the cached adapter is evicted.

| Field | Type | Required | Description |
|---|---|---|---|
| `toolset_id` | string | yes | Id of the python toolset to edit. |
| `source` | string | yes | Replacement module source. |

## `crud__update_trigger`

Partially update a trigger and return the updated row; only supplied fields change.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `name` | string | no | - |
| `description` | string | no | - |
| `enabled` | boolean | no | - |
| `config` | DelayedTriggerConfig \| ScheduledTriggerConfig \| WebhookTriggerConfig \| ChannelTriggerConfig | no | - |
