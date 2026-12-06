---
title: "speech toolset reference"
description: "All 6 tools of the speech toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `speech__get_active_speech_config`

Read the install-wide active speech config: which STT and TTS providers are active and the default voice.

(no input)

## `speech__list_stt_types`

List the provider-type metadata for the speech-to-text form: one entry per kind and the fields it takes.

(no input)

## `speech__list_tts_types`

List the provider-type metadata for the text-to-speech form: one entry per kind and the fields it takes.

(no input)

## `speech__put_active_speech_config`

Replace the install-wide active speech config in full.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | _ActiveSpeechPutBody | yes | - |

## `speech__test_stt_provider`

Test a draft speech-to-text config with a live round trip of its model list.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | _SttDraft | yes | - |

## `speech__test_tts_provider`

Test a draft text-to-speech config with a live round trip of its voice list, falling back to its model list.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | _TtsDraft | yes | - |
