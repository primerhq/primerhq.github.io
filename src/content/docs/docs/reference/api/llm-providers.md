---
title: "llm-providers REST API"
description: "All 12 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 23
---

## `GET /v1/llm_providers`

List LLMProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `q` | query | no | `string` | Case-insensitive substring match over the entity's searchable fields. Ignored when the entity declares no searchable fields. |
| `limit` | query | no | `integer` | Page size. |
| `offset` | query | no | `integer` | Offset pagination cursor. Mutually exclusive with `cursor`. |
| `cursor` | query | no | `string` | Cursor pagination token from the previous page. |
| `order_by` | query | no | `array` | Repeat the parameter for multi-field sort: ``?order_by=name:asc&order_by=id:desc``. Bare ``?order_by=name`` defaults to ascending. |

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/llm_providers`

Create LLMProvider

**Request body**

`LLMProvider` (application/json)

**Responses**

- `201`: `LLMProvider`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/llm_providers/_discover_models`

Probe a draft LLM provider for its model list

Live-probe the upstream provider for its available models.  Used by the console's "Fetch Models" button before any provider has been persisted. Returns ``{"models": [{name, context_length?}, ...]}``.  For a provider that IS already persisted, use ``GET /v1/llm_providers/{id}/discovered_models`` instead: secrets are redacted on the wire, so a config round-tripped through a GET cannot authenticate a probe.  ``ollama``, ``openresponses``, ``openchat``, ``openrouter``, ``anthropic``, and ``gemini`` expose a live list-models API. Any other provider type returns 400; the console then offers to register the provider without models.

**Request body**

`_DiscoverModelsBody` (application/json)

**Responses**

- `200`: `object`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `502`: `ProblemDetails`

## `POST /v1/llm_providers/find`

Find LLMProvider with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/llm_providers/{entity_id}`

Delete LLMProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/llm_providers/{entity_id}`

Get LLMProvider by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `LLMProvider`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/llm_providers/{entity_id}`

Replace LLMProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `LLMProvider`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/llm_providers/{provider_id}/discovered_models`

Live-probe a saved LLM provider for its upstream model list

Live-probe a provider that already exists, using its stored config.  Distinct from ``GET /llm_providers/{id}/models``, which reports what is REGISTERED (its ModelProfile rows). This reports what the upstream currently OFFERS; the difference is what the console's Fetch action turns into new profiles.  The draft-config variant above cannot serve the provider detail page: the row the console holds has its secrets redacted, so replaying that config would probe with ``"**********"`` as the API key. Reading the stored row server-side keeps the real secret where it belongs.  Returns the same ``{"models": [...]}`` shape, which the console turns into :class:`ModelProfile` rows - discovery lists what the upstream offers; a profile is what this deployment chooses to register.  Platform wave P2 (#4/#5): this is the one place a REAL, stored provider is actually probed (the draft-config sibling above has no persisted row to stamp), so success/failure here is stamped onto ``last_probe_at``/``last_probe_ok``/``last_error`` before the original outcome (result or re-raise) proceeds. The stamp writes those three fields and nothing else (:func:`_stamp_saved_probe`).

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `provider_id` | path | yes | `string` | LLMProvider id |

**Responses**

- `200`: `object`
- `400`: `ProblemDetails`
- `404`: `ProblemDetails`
- `502`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/llm_providers/{provider_id}/invalidate`

Invalidate cached LLM adapter

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `provider_id` | path | yes | `string` | LLMProvider id |

**Responses**

- `204`: (no body)
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/llm_providers/{provider_id}/model_settings`

List the model settings this provider's profiles may set

Return the settings catalogue a profile on this provider may set.  The catalogue is a property of the provider's WIRE (its type, plus its flavor where it has one), not of the row, so a provider with no profiles yet answers the same object as one with many. The console's Provider settings form reads it, and a profile saved with a key it does not name is refused at the write door.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `provider_id` | path | yes | `string` | LLMProvider id |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/llm_providers/{provider_id}/models`

List the model names registered on this provider

Return the distinct model names this provider can serve.  Derived from the provider's :class:`ModelProfile` rows rather than the adapter: profiles replaced ``LLMProvider.models[]`` as the registry of what a provider serves, so this is a storage query and no longer needs to construct an adapter. Several profiles may share a model name (that is the point of profiles), so names are deduplicated.  For a LIVE probe of what the upstream actually offers, use ``POST /v1/llm_providers/_discover_models`` - that is what the console's Fetch action drives.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `provider_id` | path | yes | `string` | LLMProvider id |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/llm_providers/{provider_id}/runtime_status`

Check the agent-runtime CLI on the host this worker runs on

Live-check the CLI an agent-runtime provider drives, on THIS host.  The row must exist and be an agent-runtime provider (claude_code, codex or antigravity; 404 otherwise). The answer is ``runtime_status``' five fields (host, installed, version, logged_in, meets_minimum): the CLI's auth output carries account details (email, org) and none of them are read, so none can come back here. The child env is Task 5's scrubbed child_env (controller ruling).

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `provider_id` | path | yes | `string` | LLMProvider id |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`
