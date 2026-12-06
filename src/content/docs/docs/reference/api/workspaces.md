---
title: "workspaces REST API of Primer"
description: "All 11 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 59
---

## `GET /v1/workspaces`

List Workspaces

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `limit` | query | no | `integer` | Page size. |
| `offset` | query | no | `integer` | Offset pagination cursor. Mutually exclusive with `cursor`. |
| `cursor` | query | no | `string` | Cursor pagination token from the previous page. |
| `order_by` | query | no | `array` | Repeat the parameter for multi-field sort: ``?order_by=name:asc&order_by=id:desc``. Bare ``?order_by=name`` defaults to ascending. |

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/workspaces`

Create Workspace from template

**Request body**

`WorkspaceCreateBody` (application/json)

**Responses**

- `201`: `Workspace`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/workspaces/find`

Find Workspaces with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/workspaces/{workspace_id}`

Destroy Workspace

Destroy the workspace and everything in it. The default workspace (prime) is refused: 403 ``reserved_workspace``.  The caller must own the workspace (P2 Task 2, replacing the old session-rank scan): a stranger answers the missing-row text, a non-owner a 403, and nothing is torn down while the gate refuses.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | Workspace id |

**Responses**

- `204`: (no body)
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/workspaces/{workspace_id}`

Get Workspace by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | Workspace id |

**Responses**

- `200`: `WorkspaceRowOut`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PATCH /v1/workspaces/{workspace_id}`

Rename a Workspace (set its human-readable label)

Update only the workspace's human-readable name.  Workspaces have no general update route (their contents are mutated through the files / sessions sub-APIs, not by re-PUTing the row). This focused PATCH lets operators label an existing workspace. An empty or null name clears the label.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | Workspace id |

**Request body**

`WorkspaceRenameBody` (application/json)

**Responses**

- `200`: `Workspace`
- `404`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/workspaces/{workspace_id}/diagnostic`

Run a short read-only diagnostic command on a workspace

Run a whitelisted program against the workspace and return stdout/stderr/exit_code. Used by the UI for a hello-world reachability smoke. The command is parsed into an argv list and run WITHOUT a shell: the program must be on the allowlist and no argument may carry shell syntax (400 otherwise). Before 01a117fd (A-06) only the first token was checked and the whole string then ran through a shell.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | Workspace id |

**Request body**

`DiagnosticExecBody` (application/json)

**Responses**

- `200`: `WorkspaceDiagnosticResult`
- `400`: `ProblemDetails`
- `404`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `PUT /v1/workspaces/{workspace_id}/events`

Set the workspace's lifecycle-event streaming config

Opt a workspace in or out of platform event streaming.  When enabled, the WorkspaceEventBridge holds one runtime stream for this workspace and emits workspace.file_changed / exec_started / exec_exited onto the event log. ``config: null`` switches it off.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | Workspace id |

**Request body**

`WorkspaceEventsBody` (application/json)

**Responses**

- `200`: `Workspace`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `DELETE /v1/workspaces/{workspace_id}/reply_binding`

Clear the reply binding for a Workspace

Detach the reply binding from this workspace.  After this call, session gates on this workspace are no longer forwarded to any channel. No-ops silently if the binding was already cleared.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | Workspace id |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/workspaces/{workspace_id}/reply_binding`

Set the reply binding for a Workspace

Attach a Channel reply binding to this workspace.  After this call, session gates (ask_user / tool_approval) on this workspace forward to the bound channel. Validates that the channel exists and that the workspace is not in a terminating phase.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | Workspace id |

**Request body**

`_ReplyBindingBody` (application/json)

**Responses**

- `200`: `Workspace`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `PUT /v1/workspaces/{workspace_id}/terminal_access`

Grant or revoke non-admin access to the workspace's integrated terminal

Toggle the per-workspace ``terminal_user_access`` flag. Owner or admin (403 ``forbidden`` otherwise).  The integrated terminal (``WS /workspaces/{id}/terminal``) is admin-only by default; setting ``enabled: true`` here admits callers holding at least the ``user`` role too (``restricted`` accounts never get a shell regardless of this toggle).

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | Workspace id |

**Request body**

`WorkspaceTerminalAccessBody` (application/json)

**Responses**

- `200`: `Workspace`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`
