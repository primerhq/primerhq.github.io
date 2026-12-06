---
title: "workspace-log REST API"
description: "All 2 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 52
---

## `GET /v1/workspaces/{workspace_id}/commit/{sha}`

Show one commit: header + per-file unified diff

Return the diff payload for a single commit in the workspace state repo. The returned shape is ``{sha, subject, body, parent, files: [{path, status, patch}]}``.  The state repo IS the ``.state`` tree (every path in it is runtime state: transcripts with any legacy traceback, session.json, mounts.json), so a non-admin gets the header with ``files: []`` and ``files_hidden: true`` (A-22). Admins get the full diff.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `sha` | path | yes | `string` | Commit object name: 7 to 64 hexadecimal digits |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
- `501`: `ProblemDetails`

## `GET /v1/workspaces/{workspace_id}/log`

Workspace state-repo git log

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `limit` | query | no | `integer` | - |
| `with_files` | query | no | `boolean` | Include per-file line deltas on each commit's `files`. Off by default because it widens the response; on the local backend it costs no extra git process (`--numstat` rides the same git log). Backends that cannot supply file data leave `files` null rather than empty - null means unknown, not zero. |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`
