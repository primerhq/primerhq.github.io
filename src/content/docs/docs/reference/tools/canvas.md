---
title: "canvas toolset reference"
description: "All 3 tools of the canvas toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `canvas__canvas_apply`

Change this session's canvas with one atomic batch of Canvas Lang statements (or JSON ops): add, change or remove elements, or clear; returns the new rev and what changed.

| Field | Type | Required | Description |
|---|---|---|---|
| `source` | string | no | Canvas Lang statements, one per line (at most 2000 statements and 600000 characters). |
| `ops` | array | no | JSON ops instead of source (at most 2000 ops and 600000 characters of JSON), applied in order: {op: "set", id, type, props? |
| `base_rev` | integer | no | The canvas rev your batch was written against. |

## `canvas__canvas_get`

Read this session's canvas, the panel above the chat, as a Canvas Lang program you can edit and resend, with the values the user set and the canvas events since your last read.

| Field | Type | Required | Description |
|---|---|---|---|
| `ids` | array | no | Element ids to read, with everything under them (at most 50). |
| `full` | boolean | no | Write Html bodies out in full instead of `... |
| `format` | one of `lang`, `json` | no | `lang` (default) returns a Canvas Lang program; `json` returns the stored form. |

## `canvas__canvas_wait`

Pause this turn until the user acts on the canvas; returns the matching events with the current values, or {timeout: true}.

| Field | Type | Required | Description |
|---|---|---|---|
| `ids` | array | no | Wait only for events on these elements (at most 50). |
| `kinds` | array | no | Wait for events of these kinds (at most 8), whether or not they wake you. |
| `timeout_s` | number | no | Give up after this many seconds (1 to 86400, default 600); the tool then returns {timeout: true}. |
