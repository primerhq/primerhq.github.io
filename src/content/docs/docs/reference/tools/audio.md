---
title: "audio toolset reference"
description: "All 4 tools of the audio toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `audio__list_audio_models`

List the models the active speech providers currently offer, per family.

(no input)

## `audio__list_audio_voices`

List the voices a text-to-speech provider offers, defaulting to the active one.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider_id` | string | no | - |

## `audio__synthesize_speech`

Synthesise speech through the active text-to-speech provider.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | _SpeechBody | yes | - |

## `audio__transcribe_audio`

Transcribe an uploaded audio segment through the active speech-to-text provider.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | Body_transcribe_audio_v1_audio_transcriptions_post | yes | - |
