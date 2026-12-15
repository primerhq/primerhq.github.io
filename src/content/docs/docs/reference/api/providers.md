---
title: "providers REST API of Primer"
description: "All 6 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 29
---

## `POST /v1/cross_encoder_providers/_test`

Test a draft cross-encoder provider before it is saved: check each named Hugging Face model on the Hub with the token. Returns {ok, models, checks} or {ok=false, error}.

**Request body**

`_ModelProviderDraft` (application/json)

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/cross_encoder_providers/_types`

Provider-type metadata for the cross-encoder provider form.

**Responses**

- `200`: `object`

## `POST /v1/embedding_providers/_test`

Test a draft embedding provider before it is saved: list the models an openai or gemini server offers, or check each named Hugging Face model on the Hub. Returns {ok, models} or {ok=false, error}.

**Request body**

`_ModelProviderDraft` (application/json)

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/embedding_providers/_types`

Provider-type metadata for the embedding provider form.

**Responses**

- `200`: `object`

## `POST /v1/huggingface/_check_models`

Check, before registering a Hugging Face provider, that each model exists on the Hub and that the token can pull it. Stores nothing; a model the Hub refuses is a result in the 200 answer.

**Request body**

`_HfCheckBody` (application/json)

**Responses**

- `200`: `_HfCheckAnswer`
- `422`: `ProblemDetails`

## `GET /v1/llm_providers/_types`

Provider-type metadata for the console form: the field shape an operator fills in per LLM provider type.

**Responses**

- `200`: `object`
