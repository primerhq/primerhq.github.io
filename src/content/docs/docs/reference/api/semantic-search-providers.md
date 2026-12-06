---
title: "semantic-search-providers REST API"
description: "All 10 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 31
---

## `GET /v1/ssp`

List SemanticSearchProvider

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

## `POST /v1/ssp`

Create SemanticSearchProvider

**Request body**

`SemanticSearchProvider` (application/json)

**Responses**

- `201`: `SemanticSearchProvider`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/ssp/_test`

Test a draft SSP config's reachability. No schema/filesystem mutation. Returns {ok: true} or {ok: false, error}.

**Request body**

`_SspTestDraft` (application/json)

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/ssp/_types`

Provider-type metadata for the SSP register form

**Responses**

- `200`: `object`

## `POST /v1/ssp/find`

Find SemanticSearchProvider with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/ssp/{entity_id}`

Delete SemanticSearchProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/ssp/{entity_id}`

Get SemanticSearchProvider by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `SemanticSearchProvider`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/ssp/{entity_id}`

Replace SemanticSearchProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `SemanticSearchProvider`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/ssp/{entity_id}/_test`

Test a saved SSP's reachability using its stored (unredacted) config. No schema/filesystem mutation. Returns {ok: true} or {ok: false, error}.

Two-endpoint shape mirroring the LLM family (discover_llm_models / discover_saved_llm_models, primer/api/routers/providers.py): the draft variant above cannot serve a saved provider's detail page, since a GET the console holds has its password redacted (SecretStr's default json-mode masking). Reading the stored row server-side keeps the real password where it belongs - this route never receives it over the wire at all, in either direction.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | SemanticSearchProvider id |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/ssp/{entity_id}/invalidate`

Invalidate cached SemanticSearch adapter

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | SemanticSearchProvider id |

**Responses**

- `204`: (no body)
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`
