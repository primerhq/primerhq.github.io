---
title: "sessions REST API of Primer"
description: "All 7 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 32
---

## `GET /v1/sessions`

List sessions across workspaces (optionally filtered)

List sessions across workspaces, optionally filtered.  Per spec §11.2. When no filter query params are supplied, falls back to a plain paginated list. When any filter is supplied, builds an AND-joined predicate and dispatches to :meth:`Storage.find`.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `status` | query | no | one of `created`, `running`, `waiting`, `paused`, `ended` | Filter by session status. |
| `session_state` | query | no | one of `waiting`, `running`, `parked`, `ended` | Filter by the derived ``session_state`` every session row serves (``waiting``, ``running``, ``parked`` or ``ended``). ``running`` means a turn is in flight right now; unlike ``status=running`` it excludes a session parked on a yielding tool and one queued for a worker that has not claimed it yet. ANDed with the other filters; ``status`` keeps its own meaning. |
| `workspace_id` | query | no | `string` | Filter by workspace_id. |
| `agent_id` | query | no | `string` | Filter by binding.agent_id. Only matches sessions whose binding kind is 'agent'; graph-bound sessions never satisfy this filter. Translated by the storage layer to a nested-JSON path lookup; backends that cannot express such paths reject the request with 400. |
| `parent_session_id` | query | no | `string` | Filter by parent_session_id. |
| `worker_id` | query | no | `string` | Filter by the id of the worker that last held the session lease (`last_worker_id`). Useful for the Workers UI page to list which sessions a given worker is currently processing or has recently touched. |
| `graph_id` | query | no | `string` | Filter by binding.graph_id. Only matches sessions whose binding kind is 'graph'; agent-bound sessions never satisfy this filter. Translated by the storage layer to a nested-JSON path lookup; backends that cannot express such paths reject the request with 400. |
| `limit` | query | no | `integer` | Page size. |
| `offset` | query | no | `integer` | Offset pagination cursor. Mutually exclusive with `cursor`. |
| `cursor` | query | no | `string` | Cursor pagination token from the previous page. |
| `order_by` | query | no | `array` | Repeat the parameter for multi-field sort: ``?order_by=name:asc&order_by=id:desc``. Bare ``?order_by=name`` defaults to ascending. |

**Responses**

- `200`: (no body)
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/sessions/find`

Find sessions with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: (no body)
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/sessions/recent`

Recently-active sessions across every live workspace

Cross-workspace "recent sessions", scoped to live workspaces only.  ``GET /sessions/find`` (unscoped) is a generic, complete finder - deliberately including sessions whose workspace was later destroyed (``ended_reason="workspace_lost"``/``"failed"``), a tombstone an audit caller may want. This route exists because the palette/rail "recent sessions" feed is NOT that caller: surfacing tombstoned sessions with no workspace/agent context made rows indistinguishable ("triplicate 'main' rows", uiv2 Phase-2 finding). Excludes any session whose workspace_id no longer names a live workspace, resolves workspace_name via a read-time join (no denormalization), and orders by last_activity_at desc.  Scans the ``_RECENT_SCAN_WINDOW`` most-recently-created sessions (not the whole table) as the candidate pool, then filters/sorts/caps to ``limit`` in memory - storage's generic Storage[T] has no order-by-expression support, so this mirrors the shape the UI's own client-side normalisation already did (SH_api.allSessions), just moved server-side where the workspace join can happen too.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `limit` | query | no | `integer` | - |

**Responses**

- `200`: `RecentSessionsResponse`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/sessions/{session_id}`

Get session by id (no workspace context required)

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `session_id` | path | yes | `string` | - |

**Responses**

- `200`: `SessionDetail`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/sessions/{session_id}/messages`

Read the session's recorded message log (paginated)

Return the recorded ``messages.jsonl`` rows for this session.  This serves the full recorded history for any status, so the console can render the output of a finished run. Reuses the generic JSONL reader; a missing file or absent workspace yields an empty log rather than a 5xx.  Access (P2 Task 3): the session inherits its workspace's access; a stranger answers the session's missing-row text.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `session_id` | path | yes | `string` | Session id |
| `limit` | query | no | `integer` | - |
| `offset` | query | no | `integer` | - |
| `after_seq` | query | no | `integer` | - |
| `visible` | query | no | `boolean` | Fold the log through the replay walk before paging: rewound rows disappear and a compacted span collapses to its marker. Off by default, because the audit and trace views need the raw stream and a rewound span must stay fetchable to render as a collapsed region. |
| `tail` | query | no | `boolean` | Return the most-recent `limit` rows (newest page) instead of the oldest. With `tail`, `offset` counts rows from the end, so the console can load a long transcript's tail immediately and page older rows lazily rather than fetching the whole log at once. |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `503`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/sessions/{session_id}/turn_log`

Read the session's per-turn structured log

Return the JSONL-encoded turn-log events for this session.  Reads ``<state_path>/sessions/<session_id>/turns.jsonl`` via the workspace runtime's :meth:`read_file`. Pagination is offset-based; ``since_seq`` skips events with ``seq <= since_seq`` so polling clients can ask for "everything new since the last frame". Access (P2 Task 3): the session inherits its workspace's access; a stranger answers the session's missing-row text.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `session_id` | path | yes | `string` | Session id |
| `limit` | query | no | `integer` | - |
| `offset` | query | no | `integer` | - |
| `since_seq` | query | no | `integer` | - |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `503`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/sessions/{session_id}/turns/{turn_no}/timeline`

Derive one turn's execution timeline

Fold this turn's records into a tree: model calls, tool round-trips, graph nodes, delegated subagent calls, and any wait segment.  Pure derivation (12-s7-design.md section 6): no trace system, no new write path. ``turn_no`` is the window ordinal produced by terminal counting over every record in messages.jsonl (a failed turn is ONE window, however many error records it wrote, and a graph turn is ONE window, however many nodes finished inside it: ``TurnWindowScanner``), and it selects the turn-log envelope run at the same ordinal. Counting is deliberately done on the UNFOLDED log so a compaction or a rewind cannot retarget a turn_no already in circulation; the response echoes the window's ``terminal_seq`` for callers that want to re-resolve it. Works on any historical session. Access (P2 Task 3): the session inherits its workspace's access; a stranger answers the session's missing-row text.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `session_id` | path | yes | `string` | Session id |
| `turn_no` | path | yes | `integer` | Turn index (0-based) |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `503`: `ProblemDetails`
- `422`: `HTTPValidationError`
