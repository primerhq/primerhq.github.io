---
title: "stt_providers toolset reference"
description: "All 6 tools of the stt_providers toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `stt_providers__create`

Create a speech-to-text provider row: a configured OpenAI-compatible ASR backend.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | SpeechToTextProvider | yes | SpeechToTextProvider body |

## `stt_providers__delete`

Delete a speech-to-text provider row.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `stt_providers__find`

Page the speech-to-text provider rows that match a predicate.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `stt_providers__get`

Read one speech-to-text provider row by its id.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `stt_providers__list`

List the speech-to-text provider rows: the configured ASR backends.

| Field | Type | Required | Description |
|---|---|---|---|
| `q` | string | no | Case-insensitive substring match over the entity's searchable fields. |
| `limit` | integer | no | Page size. |
| `offset` | integer | no | Offset pagination cursor. |
| `cursor` | string | no | Cursor pagination token from the previous page. |
| `order_by` | array | no | Repeat the parameter for multi-field sort: ``? |

## `stt_providers__update`

Replace a speech-to-text provider row in full.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | object | yes | SpeechToTextProvider body |
