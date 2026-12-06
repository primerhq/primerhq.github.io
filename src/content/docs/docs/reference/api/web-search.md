---
title: "web-search REST API of Primer"
description: "All 10 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 46
---

## `GET /v1/web_search_active_config`

Read the singleton active web search config

**Responses**

- `200`: `ActiveWebSearchConfig`
- `503`: `ProblemDetails`
- `500`: `ProblemDetails`

## `PUT /v1/web_search_active_config`

Replace the singleton active web search config

**Request body**

`_ActiveConfigPutBody` (application/json)

**Responses**

- `200`: `ActiveWebSearchConfig`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/web_search_providers`

List WebSearchProvider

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

## `POST /v1/web_search_providers`

Create WebSearchProvider

**Request body**

`WebSearchProvider` (application/json)

**Responses**

- `201`: `WebSearchProvider`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/web_search_providers/_test`

Test a draft provider config by performing a one-shot search. Builds a transient adapter, runs search(query='primer', count=1, safe_search='moderate'), then discards. Returns {ok, hits} or {ok=false, error}.

**Request body**

`_ProviderDraft` (application/json)

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/web_search_providers/_types`

Provider-type metadata for the UI form. Returns the field shape the operator needs to fill in per provider type.

**Responses**

- `200`: `object`

## `POST /v1/web_search_providers/find`

Find WebSearchProvider with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/web_search_providers/{entity_id}`

Delete WebSearchProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/web_search_providers/{entity_id}`

Get WebSearchProvider by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `WebSearchProvider`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/web_search_providers/{entity_id}`

Replace WebSearchProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `WebSearchProvider`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
