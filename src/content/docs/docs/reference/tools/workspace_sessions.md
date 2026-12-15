---
title: "workspace_sessions toolset reference"
description: "All 9 tools of the workspace_sessions toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `workspace_sessions__compact_session`

Compact a session's visible history into a summary marker: the summarising call runs and the fold is appended.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |

## `workspace_sessions__delete_session`

Permanently delete a session row and best-effort clean up its on-disk state.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |
| `force` | boolean | no | Force-delete a RUNNING session - bypass the 409 gate that normally protects against a worker writing back to a deleted row. |

## `workspace_sessions__dismiss_pending_message`

Drop one queued follow-up steer before the session's next turn runs it.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |
| `pending_id` | string | yes | - |

## `workspace_sessions__ensure_main_session`

Get (or create) the caller's own main operator session on a workspace.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | Workspace id |

## `workspace_sessions__rename_session`

Set (or clear) a session's friendly display name.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | Workspace id |
| `session_id` | string | yes | Session id |
| `body` | SessionRenameBody | yes | - |

## `workspace_sessions__restart_session`

Re-open an ENDED session and invoke it: a person's restart, with an optional fresh input.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |
| `body` | RestartBody | yes | - |

## `workspace_sessions__rewind_session`

Cut a session's visible history back to an earlier user message: a rewind marker is appended, nothing is deleted.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |
| `body` | RewindBody | yes | - |

## `workspace_sessions__set_session_response_format`

Set (or clear) the JSON Schema that constrains this session's later turns.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |
| `body` | ResponseFormatBody | yes | - |

## `workspace_sessions__switch_session_binding`

Point a session at a different agent or graph: its next turn runs under the new binding.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |
| `body` | BindingSwitchBody | yes | - |
