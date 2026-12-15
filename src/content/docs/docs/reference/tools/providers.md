---
title: "providers toolset reference"
description: "All 5 tools of the providers toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `providers__draft_test_cross_encoder_provider`

Test a draft cross-encoder provider before it is saved: check each named Hugging Face model on the Hub with the draft's token.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | _ModelProviderDraft | yes | - |

## `providers__draft_test_embedding_provider`

Test a draft embedding provider before it is saved: list the models an openai or gemini server offers, or check each named Hugging Face model on the Hub.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | _ModelProviderDraft | yes | - |

## `providers__list_cross_encoder_provider_types`

List the provider-type metadata for the cross-encoder provider form: one entry per kind and the fields it takes.

(no input)

## `providers__list_embedding_provider_types`

List the provider-type metadata for the embedding provider form: one entry per kind and the fields it takes.

(no input)

## `providers__list_llm_provider_types`

List the provider-type metadata for the LLM provider form: one entry per kind and the fields it takes.

(no input)
