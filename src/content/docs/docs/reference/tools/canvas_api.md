---
title: "canvas_api toolset reference"
description: "All 3 tools of the canvas_api toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `canvas_api__clear_canvas`

Empty a session's canvas: the operator's clear batch, applied as one atomic change.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |

## `canvas_api__post_canvas_event`

Record what a person did to one element of a session's canvas (a click, a choice, an Html emit) and deliver it to the agent by the session's state.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |
| `body` | CanvasEventBody | yes | - |

## `canvas_api__put_canvas_settings`

Replace the global canvas settings: what every canvas may load, how big it may grow, and how fast it may wake an agent.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | CanvasSettingsBody | yes | - |
