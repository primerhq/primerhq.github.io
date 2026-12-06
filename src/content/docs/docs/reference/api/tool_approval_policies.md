---
title: "tool_approval_policies REST API"
description: "All 16 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 39
---

## `GET /v1/sessions/{session_id}/tool_approval/pending`

Get Session Tool Approval Pending

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `session_id` | path | yes | `string` | - |

**Responses**

- `200`: `ToolApprovalPendingResponse`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/sessions/{session_id}/tool_approval/respond`

Post Session Tool Approval Respond

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `session_id` | path | yes | `string` | - |

**Request body**

`ToolApprovalRespondBody` (application/json)

**Responses**

- `202`: `object`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/tool_approval/records`

List Tool Approval Records

List resolved approval decisions, newest first.  ``status`` filters by decision (``all`` = no filter). ``session_id`` optionally scopes to one session; ``gate_event_key`` optionally narrows to one gate. Ordered by ``decided_at`` descending so the most recent decisions lead, mirroring the records view's default sort.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `status` | query | no | one of `all`, `approved`, `rejected`, `timeout`, `cancelled` | - |
| `session_id` | query | no | `string` | Scope to one session's resolved decisions - the session detail transcript's resolved-card renderer needs exactly this session's history, not a page of the whole instance's records to filter client-side. |
| `gate_event_key` | query | no | `string` | Look up the record for one specific gate, by the key it is STORED under: ``<event_key>@<gate_id>`` (the gate's own event key, the one its pending entry waits on, plus the gate's id) for a park that had a gate id, the bare event key for a park from before gates had ids. The stored value is matched exactly, so a bare event key does not find a gated record; the gate id is the ``gate_id`` the pending response served. 01a068da: the field carries a unique index, so this narrows to at most one record - useful for a caller that has the key in hand (e.g. confirming a just-submitted decision landed) and does not want to page through session_id history to find it. |
| `offset` | query | no | `integer` | - |
| `length` | query | no | `integer` | - |

**Responses**

- `200`: `OffsetPageResponse[ToolApprovalRecord]`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/tool_approval_policies`

List ToolApprovalPolicy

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

## `GET /v1/tool_approval_policies`

List ToolApprovalPolicy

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

## `POST /v1/tool_approval_policies`

Create ToolApprovalPolicy

**Request body**

`ToolApprovalPolicy` (application/json)

**Responses**

- `201`: `ToolApprovalPolicy`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/tool_approval_policies`

Create ToolApprovalPolicy

**Request body**

`ToolApprovalPolicy` (application/json)

**Responses**

- `201`: `ToolApprovalPolicy`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/tool_approval_policies/find`

Find ToolApprovalPolicy with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/tool_approval_policies/find`

Find ToolApprovalPolicy with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/tool_approval_policies/invalidate`

Invalidate

**Responses**

- `202`: `object`

## `DELETE /v1/tool_approval_policies/{entity_id}`

Delete ToolApprovalPolicy

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `DELETE /v1/tool_approval_policies/{entity_id}`

Delete ToolApprovalPolicy

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/tool_approval_policies/{entity_id}`

Get ToolApprovalPolicy by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `ToolApprovalPolicy`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/tool_approval_policies/{entity_id}`

Get ToolApprovalPolicy by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `ToolApprovalPolicy`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/tool_approval_policies/{entity_id}`

Replace ToolApprovalPolicy

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `ToolApprovalPolicy`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `PUT /v1/tool_approval_policies/{entity_id}`

Replace ToolApprovalPolicy

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `ToolApprovalPolicy`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
