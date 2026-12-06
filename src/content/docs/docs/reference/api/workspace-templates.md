---
title: "workspace-templates REST API"
description: "All 8 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 56
---

## `GET /v1/workspace_templates`

List WorkspaceTemplate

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

## `POST /v1/workspace_templates`

Create WorkspaceTemplate

**Request body**

`WorkspaceTemplate` (application/json)

**Responses**

- `201`: `WorkspaceTemplate`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
- `403`: `ProblemDetails`

## `POST /v1/workspace_templates/find`

Find WorkspaceTemplate with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/workspace_templates/{entity_id}`

Delete WorkspaceTemplate

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `403`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/workspace_templates/{entity_id}`

Get WorkspaceTemplate by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `WorkspaceTemplate`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/workspace_templates/{entity_id}`

Replace WorkspaceTemplate

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `WorkspaceTemplate`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
- `403`: `ProblemDetails`

## `GET /v1/workspace_templates/{entity_id}/access`

Who WorkspaceTemplate is shared with

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `AccessView`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/workspace_templates/{entity_id}/access`

Change who WorkspaceTemplate is shared with (owners only)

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
