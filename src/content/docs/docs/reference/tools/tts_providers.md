---
title: "tts_providers toolset reference"
description: "All 6 tools of the tts_providers toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `tts_providers__create`

Create a text-to-speech provider row: a configured OpenAI-compatible TTS backend.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | TextToSpeechProvider | yes | TextToSpeechProvider body |

## `tts_providers__delete`

Delete a text-to-speech provider row.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `tts_providers__find`

Page the text-to-speech provider rows that match a predicate.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `tts_providers__get`

Read one text-to-speech provider row by its id.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `tts_providers__list`

List the text-to-speech provider rows: the configured TTS backends.

| Field | Type | Required | Description |
|---|---|---|---|
| `q` | string | no | Case-insensitive substring match over the entity's searchable fields. |
| `limit` | integer | no | Page size. |
| `offset` | integer | no | Offset pagination cursor. |
| `cursor` | string | no | Cursor pagination token from the previous page. |
| `order_by` | array | no | Repeat the parameter for multi-field sort: ``? |

## `tts_providers__update`

Replace a text-to-speech provider row in full.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | object | yes | TextToSpeechProvider body |
