---
title: "workspace_yields toolset reference"
description: "All 3 tools of the workspace_yields toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `workspace_yields__list_pending_attention`

Aggregate the pending attention (approvals, asks, and every other human-gated park) across the workspaces you can see.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | no | Optional: restrict to a single workspace |
| `limit` | integer | no | - |

## `workspace_yields__list_pending_yields`

List every pending yield across all parked sessions in one workspace: what is waiting on a human there.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | Workspace id |

## `workspace_yields__list_session_pending_yields`

List the pending yields of one session: every gate it is parked on, undecided.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |
