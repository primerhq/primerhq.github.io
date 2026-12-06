---
title: "workspace-providers REST API"
description: "All 7 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 53
---

## `GET /v1/workspace_providers`

List WorkspaceProvider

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

## `POST /v1/workspace_providers`

Create WorkspaceProvider

**Request body**

`WorkspaceProvider` (application/json)

**Responses**

- `201`: `WorkspaceProvider`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/workspace_providers/_choices`

List workspace providers by id, kind and label (any signed-in user)

The workspace providers the caller may use (a use grant, or public; an admin all of them) as ``{id, kind, label, default_image}``, sorted by id.  ``kind`` is ``local``, ``container`` or ``kubernetes``. ``label`` is what a person calls it (``Local``, ``Docker``, ``Podman``, ``containerd`` or ``Kubernetes``). ``default_image`` is the image a container provider runs when a template names none, and ``null`` for the other kinds. The provider's configuration is never part of the answer.

**Responses**

- `200`: `WorkspaceProviderChoices`
- `500`: `ProblemDetails`

## `POST /v1/workspace_providers/find`

Find WorkspaceProvider with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/workspace_providers/{entity_id}`

Delete WorkspaceProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/workspace_providers/{entity_id}`

Get WorkspaceProvider by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `WorkspaceProvider`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/workspace_providers/{entity_id}`

Replace WorkspaceProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `WorkspaceProvider`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
