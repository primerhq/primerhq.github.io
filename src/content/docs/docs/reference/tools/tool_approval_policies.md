---
title: "tool_approval_policies toolset reference"
description: "All 5 tools of the tool_approval_policies toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `tool_approval_policies__find`

Find ToolApprovalPolicy rows by a predicate; the admin view over the stored gates.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `tool_approval_policies__get_session_tool_approval_pending`

Read the tool-approval gate a session is parked on: the gated call, its policy and who may decide it.

| Field | Type | Required | Description |
|---|---|---|---|
| `session_id` | string | yes | - |

## `tool_approval_policies__invalidate`

Drop the approval-policy cache everywhere, so the next gate reads the stored rows at once.

(no input)

## `tool_approval_policies__list_tool_approval_records`

List the resolved tool-approval decisions, newest first, optionally filtered by status, session or gate.

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | one of `all`, `approved`, `rejected`, `timeout`, `cancelled` | no | - |
| `session_id` | string | no | Scope to one session's resolved decisions - the session detail transcript's resolved-card renderer needs exactly this session's history, not a page of the whole instance's records to filter client-side. |
| `gate_event_key` | string | no | Look up the record for one specific gate, by the key it is STORED under: ``<event_key>@<gate_id>`` (the gate's own event key, the one its pending entry waits on, plus the gate's id) for a park that had a gate id, the bare event key for a park from before gates had ids. |
| `offset` | integer | no | - |
| `length` | integer | no | - |

## `tool_approval_policies__post_session_tool_approval_respond`

Decide a session's pending tool-approval gate: approve it or reject it.

| Field | Type | Required | Description |
|---|---|---|---|
| `session_id` | string | yes | - |
| `body` | ToolApprovalRespondBody | yes | - |
