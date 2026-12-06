---
title: "events toolset reference"
description: "All 2 tools of the events toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `events__list_events`

Read the platform event log with id-based pagination and filters.

| Field | Type | Required | Description |
|---|---|---|---|
| `after_id` | integer | no | Return events with id above this. |
| `before_id` | integer | no | Read backwards: the newest events with id below this (the filters applied), in id order. |
| `limit` | integer | no | - |
| `event_type` | string | no | Event-type glob, e. |
| `entity_kind` | string | no | - |
| `entity_id` | string | no | - |
| `workspace_id` | string | no | - |
| `since` | string | no | - |

## `events__set_subscription_paused`

Pause or resume an event subscription; admins only.

| Field | Type | Required | Description |
|---|---|---|---|
| `subscription_id` | string | yes | - |
| `body` | _PausedBody | yes | - |
