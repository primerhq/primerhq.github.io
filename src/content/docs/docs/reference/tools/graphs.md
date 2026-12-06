---
title: "graphs toolset reference"
description: "All 7 tools of the graphs toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `graphs__find`

Find the Graph rows matching a predicate tree, as a page the caller can read.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `graphs__get_access`

Show who a graph is shared with: its owners, its read and full grants, whether it is public, and the caller's own level.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `graphs__get_graph_node_turn_log`

Read one node's turn log within one graph run, as a page.

| Field | Type | Required | Description |
|---|---|---|---|
| `graph_id` | string | yes | Graph id |
| `run_id` | string | yes | Run id (WorkspaceSession or GraphThread id) |
| `node_id` | string | yes | Node id |
| `limit` | integer | no | - |
| `offset` | integer | no | - |
| `since_seq` | integer | no | - |

## `graphs__get_graph_run_node_states`

Read the per-node runtime status snapshot of one graph run.

| Field | Type | Required | Description |
|---|---|---|---|
| `graph_id` | string | yes | Graph id |
| `run_id` | string | yes | Run id (WorkspaceSession or GraphThread id) |

## `graphs__get_graph_run_turn_log`

Read one graph run's graph-level turn log, as a page.

| Field | Type | Required | Description |
|---|---|---|---|
| `graph_id` | string | yes | Graph id |
| `run_id` | string | yes | Run id (WorkspaceSession or GraphThread id) |
| `limit` | integer | no | - |
| `offset` | integer | no | - |
| `since_seq` | integer | no | - |

## `graphs__graph_status`

Check whether a graph's references resolve: the agents its agent nodes name and the sub-graphs its sub-graph nodes name.

| Field | Type | Required | Description |
|---|---|---|---|
| `graph_id` | string | yes | Graph id |

## `graphs__put_access`

Replace who a graph is shared with: its whole owners, grants, public and public_tools state in one write.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |
