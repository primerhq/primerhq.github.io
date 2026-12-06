---
title: "speech REST API of Primer"
description: "All 18 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 34
---

## `GET /v1/speech_active_config`

Read the singleton active speech config

**Responses**

- `200`: `ActiveSpeechConfig`
- `500`: `ProblemDetails`

## `PUT /v1/speech_active_config`

Replace the singleton active speech config

**Request body**

`_ActiveSpeechPutBody` (application/json)

**Responses**

- `200`: `ActiveSpeechConfig`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/stt_providers`

List SpeechToTextProvider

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

## `POST /v1/stt_providers`

Create SpeechToTextProvider

**Request body**

`SpeechToTextProvider` (application/json)

**Responses**

- `201`: `SpeechToTextProvider`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/stt_providers/_test`

Test a draft speech-to-text config with a live GET /models round trip. Returns {ok, models} or {ok=false, error}.

The draft needs only `config` (`url`, and an optional `api_key`) and may name `provider` (`openai`, the default). The row's other fields (`id`, `default_model`, `limits`) are not read, so a half-filled form can be tested. A draft without a usable `url` answers `{ok: false, error: "invalid draft: ..."}`.

**Request body**

`_SttDraft` (application/json)

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/stt_providers/_types`

Provider-type metadata for the catalog's speech-to-text form.

**Responses**

- `200`: `object`

## `POST /v1/stt_providers/find`

Find SpeechToTextProvider with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/stt_providers/{entity_id}`

Delete SpeechToTextProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/stt_providers/{entity_id}`

Get SpeechToTextProvider by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `SpeechToTextProvider`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/stt_providers/{entity_id}`

Replace SpeechToTextProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `SpeechToTextProvider`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/tts_providers`

List TextToSpeechProvider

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

## `POST /v1/tts_providers`

Create TextToSpeechProvider

**Request body**

`TextToSpeechProvider` (application/json)

**Responses**

- `201`: `TextToSpeechProvider`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/tts_providers/_test`

Test a draft text-to-speech config with a live GET /audio/voices round trip (falling back to GET /models). Returns {ok, voices} or {ok=false, error}.

The draft needs only `config` (`url`, and an optional `api_key`) and may name `provider` (`openai`, the default). The row's other fields (`id`, `default_model`, `default_voice`, `limits`) are not read, so a half-filled form can be tested. A draft without a usable `url` answers `{ok: false, error: "invalid draft: ..."}`.

**Request body**

`_TtsDraft` (application/json)

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/tts_providers/_types`

Provider-type metadata for the catalog's text-to-speech form.

**Responses**

- `200`: `object`

## `POST /v1/tts_providers/find`

Find TextToSpeechProvider with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/tts_providers/{entity_id}`

Delete TextToSpeechProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/tts_providers/{entity_id}`

Get TextToSpeechProvider by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `TextToSpeechProvider`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/tts_providers/{entity_id}`

Replace TextToSpeechProvider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `TextToSpeechProvider`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
