---
title: "cross_encoder_providers REST API"
description: "All 2 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 13
---

## `GET /v1/cross_encoder_providers/{entity_id}/access`

Who CrossEncoderProvider is shared with

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `AccessView`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/cross_encoder_providers/{entity_id}/access`

Change who CrossEncoderProvider is shared with (owners only)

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
