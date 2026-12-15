---
title: "agents toolset reference"
description: "All 4 tools of the agents toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `agents__agent_status`

Check whether an agent's references resolve: the model profile and provider chain it names, and every toolset its tool list names.

| Field | Type | Required | Description |
|---|---|---|---|
| `agent_id` | string | yes | Agent id |

## `agents__find`

Find the Agent rows matching a predicate tree, as a page the caller can read.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `agents__get_access`

Show who an agent is shared with: its owners, its read and full grants, whether it is public, and the caller's own level.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `agents__put_access`

Replace who an agent is shared with: its whole owners, grants, public and public_tools state in one write.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |
