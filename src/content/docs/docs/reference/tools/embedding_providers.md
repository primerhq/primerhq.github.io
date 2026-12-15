---
title: "embedding_providers toolset reference"
description: "All 6 tools of the embedding_providers toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `embedding_providers__discover_embedding_models`

Probe a draft embedding provider's upstream for the models it offers.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | _DiscoverModelsBody | yes | - |

## `embedding_providers__find`

Page the embedding provider rows that match a predicate.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `embedding_providers__get_access`

Show who may use this embedding provider: its use grants and your own level on it.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `embedding_providers__get_embedding_provider_models`

List the model names registered on this embedding provider, from its stored row.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider_id` | string | yes | EmbeddingProvider id |

## `embedding_providers__invalidate_embedding_provider`

Drop the cached embedder adapter for this provider so the next call rebuilds it from the stored row.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider_id` | string | yes | EmbeddingProvider id |

## `embedding_providers__put_access`

Set who may use this embedding provider: replace its use grants in full.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |
