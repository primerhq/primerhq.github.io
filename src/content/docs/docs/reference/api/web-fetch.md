---
title: "web-fetch REST API of Primer"
description: "All 10 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 45
---

## `GET /v1/web_fetch_active_config`

Read the singleton active web fetch config

**Responses**

- `200`: `ActiveWebFetchConfig`
- `503`: `ProblemDetails`
- `500`: `ProblemDetails`

## `PUT /v1/web_fetch_active_config`

Replace the singleton active web fetch config

**Request body**

`_ActiveConfigPutBody` (application/json)

**Responses**

- `200`: `ActiveWebFetchConfig`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/web_fetch_providers`

List WebFetchProvider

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

## `POST /v1/web_fetch_providers`

Create WebFetchProvider

**Request body**

`WebFetchProvider` (application/json)

**Responses**

- `201`: `WebFetchProvider`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/web_fetch_providers/_test`

Test a draft provider config by performing a one-shot fetch. Builds a transient adapter, runs fetch(url='https://example.com'), then discards. Returns {ok, title, chars} or {ok=false, error}.

**Request body**

`_ProviderDraft` (application/json)

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/web_fetch_providers/_types`

Provider-type metadata for the UI form. Returns the field shape the operator needs to fill in per provider type.

**Responses**

- `200`: `object`

## `POST /v1/web_fetch_providers/find`

Find WebFetchProvider with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/web_fetch_providers/{entity_id}`

Delete WebFetchProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/web_fetch_providers/{entity_id}`

Get WebFetchProvider by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `WebFetchProvider`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/web_fetch_providers/{entity_id}`

Replace WebFetchProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `WebFetchProvider`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
