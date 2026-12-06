---
title: "llm_providers toolset reference"
description: "All 9 tools of the llm_providers toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `llm_providers__discover_llm_models`

Probe a draft LLM provider's upstream for the models it currently offers.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | _DiscoverModelsBody | yes | - |

## `llm_providers__discover_saved_llm_models`

Probe a saved LLM provider's upstream for the models it currently offers, using its stored, unmasked config.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider_id` | string | yes | LLMProvider id |

## `llm_providers__find`

Page the LLM provider rows that match a predicate.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `llm_providers__get_access`

Show who may use this LLM provider: its use grants and your own level on it.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `llm_providers__get_llm_provider_model_settings`

List the model settings a profile on this provider may set, from the provider's wire.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider_id` | string | yes | LLMProvider id |

## `llm_providers__get_llm_provider_models`

List the model names registered on this provider, from its model profile rows.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider_id` | string | yes | LLMProvider id |

## `llm_providers__get_llm_provider_runtime_status`

Check the agent-runtime CLI this provider drives, on the host this worker runs on.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider_id` | string | yes | LLMProvider id |

## `llm_providers__invalidate_llm_provider`

Drop the cached LLM adapter for this provider so the next call rebuilds it from the stored row.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider_id` | string | yes | LLMProvider id |

## `llm_providers__put_access`

Set who may use this LLM provider: replace its use grants in full.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |
