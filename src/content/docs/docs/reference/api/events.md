---
title: "events REST API of Primer"
description: "All 2 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 18
---

## `POST /v1/event_subscriptions/{subscription_id}/paused`

Pause or resume an event subscription

The one mutation allowed on system-managed subscriptions.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `subscription_id` | path | yes | `string` | - |

**Request body**

`_PausedBody` (application/json)

**Responses**

- `200`: `EventSubscription`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/events`

Read the platform event log

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `after_id` | query | no | `integer` | Return events with id above this. |
| `before_id` | query | no | `integer` | Read backwards: the newest events with id below this (the filters applied), in id order. A page may come back short with next_before_id set when the bounded scan ran out; ask again with it. Not with after_id. |
| `limit` | query | no | `integer` | - |
| `event_type` | query | no | `string` | Event-type glob, e.g. 'agent.*'. |
| `entity_kind` | query | no | `string` | - |
| `entity_id` | query | no | `string` | - |
| `workspace_id` | query | no | `string` | - |
| `since` | query | no | `string` | - |

**Responses**

- `200`: `EventListResponse`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`
