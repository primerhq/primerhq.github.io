---
title: "oidc-providers REST API"
description: "All 6 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 28
---

## `GET /v1/admin/oidc-providers`

List OidcProvider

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

## `POST /v1/admin/oidc-providers`

Create OidcProvider

**Request body**

`OidcProvider` (application/json)

**Responses**

- `201`: `OidcProvider`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/admin/oidc-providers/find`

Find OidcProvider with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/admin/oidc-providers/{entity_id}`

Delete OidcProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/admin/oidc-providers/{entity_id}`

Get OidcProvider by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `OidcProvider`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/admin/oidc-providers/{entity_id}`

Replace OidcProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `OidcProvider`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
