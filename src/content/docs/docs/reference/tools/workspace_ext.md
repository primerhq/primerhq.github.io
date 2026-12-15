---
title: "workspace_ext toolset reference"
description: "All 5 tools of the workspace_ext toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `workspace_ext__invoke_graph`

Run another graph inside the current workspace session and get its output text; the child's state nests under this session.

| Field | Type | Required | Description |
|---|---|---|---|
| `graph_id` | string | yes | Graph to run. |
| `input` | string | yes | Input for the graph. |

## `workspace_ext__sleep`

Pause this agent turn for a fixed number of seconds (fractional allowed); the worker is released while it waits.

| Field | Type | Required | Description |
|---|---|---|---|
| `seconds` | number | yes | Number of seconds to sleep. |

## `workspace_ext__subscribe_to_channel_event`

Park the calling session until a matching channel event fires the given channel trigger.

| Field | Type | Required | Description |
|---|---|---|---|
| `trigger_id` | string | yes | Channel trigger id to subscribe to. |
| `event_matcher` | EventMatcher | no | Predicate gating which channel event resumes this session (AND of present fields). |

## `workspace_ext__subscribe_to_trigger`

Park the calling session until the named trigger fires; the fire's context is the tool result.

| Field | Type | Required | Description |
|---|---|---|---|
| `trigger_id` | string | yes | Trigger id to subscribe to. |

## `workspace_ext__watch_files`

Watch one or more workspace-relative paths and pause this turn until something changes (or the timeout lands).

| Field | Type | Required | Description |
|---|---|---|---|
| `paths` | array | yes | Workspace-relative paths to watch. |
| `timeout_seconds` | number | no | Optional per-call timeout. |
| `batch_window_ms` | integer | no | After the first change is detected, the watcher waits this many milliseconds for more changes before publishing one coalesced burst. |
