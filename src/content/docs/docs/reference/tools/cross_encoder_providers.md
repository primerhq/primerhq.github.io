---
title: "cross_encoder_providers toolset reference"
description: "All 5 tools of the cross_encoder_providers toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `cross_encoder_providers__find`

Page the cross-encoder provider rows that match a predicate.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `cross_encoder_providers__get_access`

Show who may use this cross-encoder provider: its use grants and your own level on it.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `cross_encoder_providers__get_cross_encoder_provider_models`

List the model names registered on this cross-encoder provider, from its stored row.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider_id` | string | yes | CrossEncoderProvider id |

## `cross_encoder_providers__invalidate_cross_encoder_provider`

Drop the cached cross-encoder adapter for this provider so the next call rebuilds it from the stored row.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider_id` | string | yes | CrossEncoderProvider id |

## `cross_encoder_providers__put_access`

Set who may use this cross-encoder provider: replace its use grants in full.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |
