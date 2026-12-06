---
title: "workspace-yields REST API"
description: "All 3 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 57
---

## `GET /v1/workspaces/{workspace_id}/sessions/{session_id}/yields/pending`

Pending yields for one session (inline session-stream affordances)

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/workspaces/{workspace_id}/yields/pending`

Aggregated pending yields across all sessions (Studio Action Required)

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | Workspace id |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/yields/pending`

Aggregated pending attention across all workspaces (Inbox / System dashboard)

Aggregate pending attention (approvals, ask_user, and everything else parked on a human) across every workspace the caller can see.  Drives the cross-workspace Inbox rail and the System dashboard's "needs a human, every workspace" table. Unlike ``GET /workspaces/{workspace_id}/yields/pending`` (session-shaped, single-workspace), this endpoint is workspace-shaped for the Inbox row contract::      {         "items": [             {                 "workspace_id": str,                 "workspace_name": str | None,                 "session_id": str,                 "session_name": str | None,                 "kind": "approval" | "ask" | "parked",                 "agent_binding": dict,                 "initiated_by": dict | null,  # creator projection for                                               # rank-aware console controls                 "created_at": str,   # ISO-8601; parked_at, falling back                                      # to the session's created_at                 "tool_call_id": str | None,   # the parked call a decision names                 "gate_id": str | None,   # the id of that gate: send it back with the decision (409 approval_stale if replaced)                 "approval": {"tool_name", "arguments", "truncated",                              "argument_keys"} | None,                                      # approval rows only; None when the park                                      # does not say what it is waiting on                 "approvers": dict | None,   # approval rows only: who may decide                                      # (ApproverSpec); None = anyone                 "prompt": str,       # ask / parked rows only: the question or                                      # the wait, cut to 240 characters             },             …         ],         "total": int,     }  ``kind`` collapses the full yield-tool vocabulary down to the three buckets the Inbox cares about: ``"approval"`` (tool-approval gate), ``"ask"`` (``ask_user``), and ``"parked"`` (everything else parked pending a human - ``watch_files``, ``sleep``, etc).  Only sessions with ``parked_status == "parked"`` are included. Items are ordered newest-first by the same timestamp exposed as ``created_at`` and capped at ``limit`` (default 100); ``total`` reports the full matching count regardless of the cap. A non-admin sees only the sessions of workspaces they read (access-control P2 Task 5): the filter is part of the query, so ``total`` counts what they may read.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | query | no | `string` | Optional: restrict to a single workspace |
| `limit` | query | no | `integer` | - |

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`
