---
title: "channel_providers toolset reference"
description: "All 3 tools of the channel_providers toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `channel_providers__find`

Find ChannelProvider rows matching a predicate, with pagination.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `channel_providers__get_access`

Show who a channel provider is shared with, as the caller may see it.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `channel_providers__put_access`

Replace who may use a channel provider; admins only.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |
