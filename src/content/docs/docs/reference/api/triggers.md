---
title: "triggers REST API of Primer"
description: "All 14 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 43
---

## `GET /v1/triggers`

List triggers

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `kind` | query | no | `string` | Filter by trigger kind (delayed / scheduled / webhook / channel). |
| `enabled` | query | no | `boolean` | Filter by enabled flag. |

**Responses**

- `200`: `object`
- `422`: `HTTPValidationError`

## `POST /v1/triggers`

Create a trigger

**Request body**

`TriggerCreateBody` (application/json)

**Responses**

- `201`: (no body)
- `422`: `HTTPValidationError`

## `GET /v1/triggers/{entity_id}/access`

Who Trigger is shared with

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `AccessView`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/triggers/{entity_id}/access`

Change who Trigger is shared with (owners only)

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

## `DELETE /v1/triggers/{trigger_id}`

Delete a trigger (cascade)

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `trigger_id` | path | yes | `string` | - |

**Responses**

- `200`: (no body)
- `422`: `HTTPValidationError`

## `GET /v1/triggers/{trigger_id}`

Get a trigger

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `trigger_id` | path | yes | `string` | - |

**Responses**

- `200`: (no body)
- `422`: `HTTPValidationError`

## `PUT /v1/triggers/{trigger_id}`

Update a trigger

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `trigger_id` | path | yes | `string` | - |

**Request body**

`TriggerUpdateBody` (application/json)

**Responses**

- `200`: (no body)
- `422`: `HTTPValidationError`

## `POST /v1/triggers/{trigger_id}/fire_now`

Synchronously fire a trigger

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `trigger_id` | path | yes | `string` | - |

**Responses**

- `200`: (no body)
- `422`: `HTTPValidationError`

## `POST /v1/triggers/{trigger_id}/rotate_token`

Rotate the webhook token for a webhook trigger

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `trigger_id` | path | yes | `string` | - |

**Responses**

- `200`: (no body)
- `422`: `HTTPValidationError`

## `GET /v1/triggers/{trigger_id}/subscriptions`

List subscriptions for a trigger

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `trigger_id` | path | yes | `string` | - |

**Responses**

- `200`: `object`
- `422`: `HTTPValidationError`

## `POST /v1/triggers/{trigger_id}/subscriptions`

Create a subscription

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `trigger_id` | path | yes | `string` | - |

**Request body**

`SubscriptionCreateBody` (application/json)

**Responses**

- `201`: (no body)
- `422`: `HTTPValidationError`

## `DELETE /v1/triggers/{trigger_id}/subscriptions/{subscription_id}`

Delete a subscription

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `trigger_id` | path | yes | `string` | - |
| `subscription_id` | path | yes | `string` | - |

**Responses**

- `200`: (no body)
- `422`: `HTTPValidationError`

## `GET /v1/triggers/{trigger_id}/subscriptions/{subscription_id}`

Get a subscription

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `trigger_id` | path | yes | `string` | - |
| `subscription_id` | path | yes | `string` | - |

**Responses**

- `200`: (no body)
- `422`: `HTTPValidationError`

## `PUT /v1/triggers/{trigger_id}/subscriptions/{subscription_id}`

Update a subscription

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `trigger_id` | path | yes | `string` | - |
| `subscription_id` | path | yes | `string` | - |

**Request body**

`SubscriptionUpdateBody` (application/json)

**Responses**

- `200`: (no body)
- `422`: `HTTPValidationError`
