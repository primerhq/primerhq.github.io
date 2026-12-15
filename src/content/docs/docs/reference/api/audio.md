---
title: "audio REST API of Primer"
description: "All 4 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 5
---

## `GET /v1/audio/models`

List the models the active speech providers currently offer, per family. Feeds the catalog's model pickers.

**Responses**

- `200`: `object`

## `POST /v1/audio/speech`

Synthesise speech through the active text-to-speech provider. JSON in, chunked audio out as it is synthesised.

**Request body**

`_SpeechBody` (application/json)

**Responses**

- `200`: (no body)
- `502`: `ProblemDetails`
- `503`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/audio/transcriptions`

Transcribe an uploaded audio segment through the active speech-to-text provider. Multipart in, JSON out.

**Request body**

`Body_transcribe_audio_v1_audio_transcriptions_post` (multipart/form-data)

**Responses**

- `200`: `object`
- `502`: `ProblemDetails`
- `503`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/audio/voices`

List the voices a text-to-speech provider offers. Defaults to the active provider; pass provider_id to inspect another row.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `provider_id` | query | no | `string` | - |

**Responses**

- `200`: `object`
- `422`: `HTTPValidationError`
