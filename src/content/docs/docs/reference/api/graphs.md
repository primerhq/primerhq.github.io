---
title: "graphs REST API of Primer"
description: "All 12 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 20
---

## `GET /v1/graphs`

List Graph

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `q` | query | no | `string` | Case-insensitive substring match over the entity's searchable fields. Ignored when the entity declares no searchable fields. |
| `limit` | query | no | `integer` | Page size. |
| `offset` | query | no | `integer` | Offset pagination cursor. Mutually exclusive with `cursor`. |
| `cursor` | query | no | `string` | Cursor pagination token from the previous page. |
| `order_by` | query | no | `array` | Repeat the parameter for multi-field sort: ``?order_by=name:asc&order_by=id:desc``. Bare ``?order_by=name`` defaults to ascending. |

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/graphs`

Create Graph

**Request body**

`Graph` (application/json)

**Responses**

- `201`: `Graph`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/graphs/find`

Find Graph with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/graphs/{entity_id}`

Delete Graph

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/graphs/{entity_id}`

Get Graph by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `Graph`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/graphs/{entity_id}`

Replace Graph

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `Graph`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/graphs/{entity_id}/access`

Who Graph is shared with

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `AccessView`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/graphs/{entity_id}/access`

Change who Graph is shared with (owners only)

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`AccessUpdate` (application/json)

**Responses**

- `200`: `AccessView`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/graphs/{graph_id}/runs/{run_id}/node_states`

Per-node runtime status snapshot for a graph run

Project the persisted per-node ``NodeRuntimeState`` for a run, joined with the graph definition so every node id carries its ``kind``. Nodes that have not run yet (absent from the persisted state map) surface as ``pending``.  A fan-out target (broadcast/map) runs as N instances keyed ``"{base}[{i}]"`` in the state map (``_FanoutInstance.synthesized_id``), not under its bare graph-definition id - each live instance is surfaced as its own row (``node_id="worker[0]"`` etc.), grouped under the base node's declared ``kind``, rather than one row per graph-definition node that a bare-id lookup would never match (the lookup always missed, so every fan-out node showed "pending" forever regardless of its real status - 01a05935 item 1).  Resolution mirrors the graph turn-log routes: 1. ``run_id`` is a WorkspaceSession bound to a graph -> read    ``<state_path>/graphs/<run_id>/state.json`` via the workspace. 2. ``run_id`` is a GraphThread -> read ``thread.node_states``. 3. Neither -> 404.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `graph_id` | path | yes | `string` | Graph id |
| `run_id` | path | yes | `string` | Run id (WorkspaceSession or GraphThread id) |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/graphs/{graph_id}/runs/{run_id}/nodes/{node_id}/turn_log`

Read a single node's turn log within a graph run

Same dispatch as the graph-level route but scoped to a single node. For workspace runs this reads ``<state_path>/graphs/<run_id>/nodes/<node_id>/turns.jsonl``. For storage runs it filters on ``node_id == node_id``.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `graph_id` | path | yes | `string` | Graph id |
| `run_id` | path | yes | `string` | Run id (WorkspaceSession or GraphThread id) |
| `node_id` | path | yes | `string` | Node id |
| `limit` | query | no | `integer` | - |
| `offset` | query | no | `integer` | - |
| `since_seq` | query | no | `integer` | - |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/graphs/{graph_id}/runs/{run_id}/turn_log`

Read graph-level turn log (superstep events)

Read the per-run graph-level turn log.  Resolution order: 1. ``run_id`` matches a WorkspaceSession bound to a graph → read    ``<state_path>/graphs/<run_id>/turns.jsonl`` via the workspace. 2. ``run_id`` matches a GraphThread → query TurnLogRecord storage    for ``run_id == run_id`` AND ``node_id IS NULL``. 3. Neither → 404.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `graph_id` | path | yes | `string` | Graph id |
| `run_id` | path | yes | `string` | Run id (WorkspaceSession or GraphThread id) |
| `limit` | query | no | `integer` | - |
| `offset` | query | no | `integer` | - |
| `since_seq` | query | no | `integer` | - |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `503`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/graphs/{graph_id}/status`

Validate the graph's external references

Returns ``{"ok": bool, "issues": [...]}`` describing any unresolved references on the graph (agent-node and subgraph-node references).

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `graph_id` | path | yes | `string` | Graph id |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `503`: `ProblemDetails`
- `422`: `HTTPValidationError`
