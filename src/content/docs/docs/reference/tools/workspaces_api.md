---
title: "workspaces_api toolset reference"
description: "All 5 tools of the workspaces_api toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `workspaces_api__diagnostic_workspace`

Run a whitelisted read-only diagnostic command on a workspace and return its output and exit code.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | Workspace id |
| `body` | DiagnosticExecBody | yes | - |

## `workspaces_api__find_workspaces`

Find Workspace rows by a predicate, across the workspaces you may read.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `workspaces_api__rename_workspace`

Set (or clear) a workspace's human-readable name label.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | Workspace id |
| `body` | WorkspaceRenameBody | yes | - |

## `workspaces_api__set_workspace_events`

Set a workspace's lifecycle-event streaming config: opt it in or out of the platform event log.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | Workspace id |
| `body` | WorkspaceEventsBody | yes | - |

## `workspaces_api__set_workspace_terminal_access`

Grant or revoke non-admin access to a workspace's integrated terminal.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | Workspace id |
| `body` | WorkspaceTerminalAccessBody | yes | - |
