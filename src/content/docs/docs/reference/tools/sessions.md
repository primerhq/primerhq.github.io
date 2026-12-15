---
title: "sessions toolset reference"
description: "All 7 tools of the sessions toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `sessions__find_sessions`

Find session rows with a field-comparison predicate, across the workspaces you may read.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `sessions__get_session_by_id`

Read one session row by id, with no workspace context, plus its live extras.

| Field | Type | Required | Description |
|---|---|---|---|
| `session_id` | string | yes | - |

## `sessions__get_session_turn_log`

Read the session's per-turn structured log: the JSONL turn events, paged.

| Field | Type | Required | Description |
|---|---|---|---|
| `session_id` | string | yes | Session id |
| `limit` | integer | no | - |
| `offset` | integer | no | - |
| `since_seq` | integer | no | - |

## `sessions__get_session_turn_timeline`

Derive one turn's execution timeline: model calls, tool round-trips, graph nodes, delegated subagent calls and wait segments as a tree.

| Field | Type | Required | Description |
|---|---|---|---|
| `session_id` | string | yes | Session id |
| `turn_no` | integer | yes | Turn index (0-based) |

## `sessions__list_sessions`

List session rows across workspaces, optionally filtered and paged.

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | one of `created`, `running`, `waiting`, `paused`, `ended` | no | Filter by session status. |
| `session_state` | one of `waiting`, `running`, `parked`, `ended` | no | Filter by the derived ``session_state`` every session row serves (``waiting``, ``running``, ``parked`` or ``ended``). |
| `workspace_id` | string | no | Filter by workspace_id. |
| `agent_id` | string | no | Filter by binding. |
| `parent_session_id` | string | no | Filter by parent_session_id. |
| `worker_id` | string | no | Filter by the id of the worker that last held the session lease (`last_worker_id`). |
| `graph_id` | string | no | Filter by binding. |
| `limit` | integer | no | Page size. |
| `offset` | integer | no | Offset pagination cursor. |
| `cursor` | string | no | Cursor pagination token from the previous page. |
| `order_by` | array | no | Repeat the parameter for multi-field sort: ``? |

## `sessions__recent_sessions`

List the recently-active sessions across live workspaces, newest activity first (the palette and rail feed).

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | - |

## `sessions__set_parked_session_priority`

Set the priority of a session's current park, so a worker picks it up sooner or later.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |
| `body` | ParkedPriorityBody | yes | - |
