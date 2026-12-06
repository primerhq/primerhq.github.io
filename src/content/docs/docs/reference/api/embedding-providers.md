---
title: "embedding-providers REST API"
description: "All 9 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 15
---

## `GET /v1/embedding_providers`

List EmbeddingProvider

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

## `POST /v1/embedding_providers`

Create EmbeddingProvider

**Request body**

`EmbeddingProvider` (application/json)

**Responses**

- `201`: `EmbeddingProvider`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/embedding_providers/_discover_models`

Probe a draft embedding provider for its model list

Mirror of ``discover_llm_models`` for embedding providers.  ``openai`` (OpenAI-compatible HTTP) lists whatever the server's ``/models`` answers, chat models included, and ``gemini`` lists the models of Google's ListModels that support ``embedContent``. ``huggingface`` (local sentence-transformers) has no inventory to list, because the operator names its models, so it answers 400 here and the frontend falls back to curated suggestions.

**Request body**

`_DiscoverModelsBody` (application/json)

**Responses**

- `200`: `object`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `502`: `ProblemDetails`

## `POST /v1/embedding_providers/find`

Find EmbeddingProvider with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/embedding_providers/{entity_id}`

Delete EmbeddingProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/embedding_providers/{entity_id}`

Get EmbeddingProvider by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `EmbeddingProvider`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/embedding_providers/{entity_id}`

Replace EmbeddingProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `EmbeddingProvider`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/embedding_providers/{provider_id}/invalidate`

Invalidate cached embedder adapter

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `provider_id` | path | yes | `string` | EmbeddingProvider id |

**Responses**

- `204`: (no body)
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/embedding_providers/{provider_id}/models`

Fetch live model list from the embedding provider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `provider_id` | path | yes | `string` | EmbeddingProvider id |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `502`: `ProblemDetails`
- `504`: `ProblemDetails`
- `422`: `HTTPValidationError`
