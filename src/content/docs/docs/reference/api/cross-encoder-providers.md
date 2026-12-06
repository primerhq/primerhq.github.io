---
title: "cross-encoder-providers REST API"
description: "All 8 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 12
---

## `GET /v1/cross_encoder_providers`

List CrossEncoderProvider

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

## `POST /v1/cross_encoder_providers`

Create CrossEncoderProvider

**Request body**

`CrossEncoderProvider` (application/json)

**Responses**

- `201`: `CrossEncoderProvider`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/cross_encoder_providers/find`

Find CrossEncoderProvider with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/cross_encoder_providers/{entity_id}`

Delete CrossEncoderProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/cross_encoder_providers/{entity_id}`

Get CrossEncoderProvider by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `CrossEncoderProvider`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/cross_encoder_providers/{entity_id}`

Replace CrossEncoderProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `CrossEncoderProvider`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/cross_encoder_providers/{provider_id}/invalidate`

Invalidate cached cross-encoder adapter

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `provider_id` | path | yes | `string` | CrossEncoderProvider id |

**Responses**

- `204`: (no body)
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/cross_encoder_providers/{provider_id}/models`

Fetch live model list from the cross-encoder provider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `provider_id` | path | yes | `string` | CrossEncoderProvider id |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `502`: `ProblemDetails`
- `504`: `ProblemDetails`
- `422`: `HTTPValidationError`
