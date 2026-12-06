---
title: "artifact-storage-providers REST API"
description: "All 11 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 4
---

## `GET /v1/artifact_storage_active_config`

Read the active artifact store.

**Responses**

- `200`: `ActiveArtifactStorageConfig`
- `500`: `ProblemDetails`

## `PUT /v1/artifact_storage_active_config`

Select the artifact store used for new writes.

**Request body**

`_ActiveArtifactStoragePutBody` (application/json)

**Responses**

- `200`: `ActiveArtifactStorageConfig`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/artifact_storage_providers`

List ArtifactStorageProvider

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

## `POST /v1/artifact_storage_providers`

Create ArtifactStorageProvider

**Request body**

`ArtifactStorageProvider` (application/json)

**Responses**

- `201`: `ArtifactStorageProvider`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/artifact_storage_providers/_test`

Test a draft artifact-storage provider with a live round trip.

**Request body**

`_ArtifactStorageDraft` (application/json)

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/artifact_storage_providers/_types`

Provider-type metadata for the catalog's artifact-storage form.

**Responses**

- `200`: `object`

## `POST /v1/artifact_storage_providers/find`

Find ArtifactStorageProvider with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/artifact_storage_providers/{entity_id}`

Delete ArtifactStorageProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `403`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/artifact_storage_providers/{entity_id}`

Get ArtifactStorageProvider by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `ArtifactStorageProvider`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/artifact_storage_providers/{entity_id}`

Replace ArtifactStorageProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `ArtifactStorageProvider`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/artifact_storage_providers/{provider_id}/_test`

Test a saved artifact-storage provider with a live round trip.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `provider_id` | path | yes | `string` | - |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`
