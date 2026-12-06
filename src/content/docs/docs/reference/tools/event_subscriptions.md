---
title: "event_subscriptions toolset reference"
description: "All 6 tools of the event_subscriptions toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `event_subscriptions__create`

Create a durable event-log subscription (a filter plus a sink) and return the stored row.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | EventSubscription | yes | EventSubscription body |

## `event_subscriptions__delete`

Delete an event subscription by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `event_subscriptions__find`

Find event subscriptions matching a predicate, with pagination.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `event_subscriptions__get`

Get one event subscription by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `event_subscriptions__list`

List event subscriptions as a page, with optional pagination.

| Field | Type | Required | Description |
|---|---|---|---|
| `q` | string | no | Case-insensitive substring match over the entity's searchable fields. |
| `limit` | integer | no | Page size. |
| `offset` | integer | no | Offset pagination cursor. |
| `cursor` | string | no | Cursor pagination token from the previous page. |
| `order_by` | array | no | Repeat the parameter for multi-field sort: ``? |

## `event_subscriptions__update`

Replace an event subscription's whole row (filter, sink, paused, description); the body's id must equal the path id.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | object | yes | EventSubscription body |
