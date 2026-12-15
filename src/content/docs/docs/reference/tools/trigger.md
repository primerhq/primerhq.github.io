---
title: "trigger toolset reference"
description: "All 11 tools of the trigger toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `trigger__create`

Create a new trigger and return the created row.

| Field | Type | Required | Description |
|---|---|---|---|
| `slug` | string | yes | Unique: a lowercase letter, then lowercase letters, digits or '-' (2 to 64 characters). |
| `name` | string | yes | - |
| `description` | string | no | - |
| `config` | DelayedTriggerConfig \| ScheduledTriggerConfig \| WebhookTriggerConfig \| ChannelTriggerConfig | yes | - |
| `enabled` | boolean | no | - |

## `trigger__create_subscription`

Create a subscription bound to a trigger.

| Field | Type | Required | Description |
|---|---|---|---|
| `trigger_id` | string | yes | - |
| `config` | AgentFreshSubConfig \| GraphFreshSubConfig \| ParkedSessionSubConfig \| SessionAppendSubConfig | yes | - |
| `payload_template` | string | no | - |
| `parallelism` | one of `skip`, `queue` | no | - |
| `description` | string | no | - |
| `enabled` | boolean | no | - |

## `trigger__delete`

Delete a trigger and cascade-delete all of its subscriptions.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Trigger id. |

## `trigger__delete_subscription`

Delete one subscription, scoped to its trigger.

| Field | Type | Required | Description |
|---|---|---|---|
| `trigger_id` | string | yes | - |
| `subscription_id` | string | yes | - |

## `trigger__fire_now`

Synchronously fire a trigger now, dispatching every enabled subscription.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Trigger id. |

## `trigger__get`

Get one trigger by id, returning the full Trigger row.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Trigger id. |

## `trigger__get_subscription`

Get one subscription, scoped to its trigger.

| Field | Type | Required | Description |
|---|---|---|---|
| `trigger_id` | string | yes | - |
| `subscription_id` | string | yes | - |

## `trigger__list`

List the triggers the caller can read, optionally filtered by kind and enabled state.

| Field | Type | Required | Description |
|---|---|---|---|
| `kind` | string | no | Optional filter by trigger kind: 'delayed', 'scheduled', 'webhook' or 'channel'. |
| `enabled` | boolean | no | Optional filter by enabled flag. |

## `trigger__list_subscriptions`

List the subscriptions bound to one trigger.

| Field | Type | Required | Description |
|---|---|---|---|
| `trigger_id` | string | yes | - |

## `trigger__update`

Partially update a trigger and return the updated row; only supplied fields change.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `name` | string | no | - |
| `description` | string | no | - |
| `enabled` | boolean | no | - |
| `config` | DelayedTriggerConfig \| ScheduledTriggerConfig \| WebhookTriggerConfig \| ChannelTriggerConfig | no | - |

## `trigger__update_subscription`

Partially update a subscription and return it; only supplied fields change.

| Field | Type | Required | Description |
|---|---|---|---|
| `trigger_id` | string | yes | - |
| `subscription_id` | string | yes | - |
| `payload_template` | string | no | - |
| `parallelism` | one of `skip`, `queue` | no | - |
| `enabled` | boolean | no | - |
| `description` | string | no | - |
