---
title: "workspace-files REST API"
description: "All 9 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 51
---

## `DELETE /v1/workspaces/{workspace_id}/files`

Delete a file or directory

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `path` | query | yes | `string` | Workspace-relative path |
| `recursive` | query | no | `boolean` | Delete a non-empty directory and all its contents |

**Responses**

- `204`: (no body)
- `400`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/workspaces/{workspace_id}/files`

List files at a workspace path

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `path` | query | no | `string` | Workspace-relative path |
| `recursive` | query | no | `boolean` | - |
| `limit` | query | no | `integer` | - |
| `offset` | query | no | `integer` | - |

**Responses**

- `200`: `object`
- `400`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/workspaces/{workspace_id}/files`

Replace (or create) a file's contents

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `path` | query | yes | `string` | Workspace-relative path |
| `etag` | query | no | `string` | Optimistic-concurrency etag from a prior read response |

**Request body**

`FileWriteBody` (application/json)

**Responses**

- `204`: (no body)
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
- `412`: `ProblemDetails`

## `POST /v1/workspaces/{workspace_id}/files/dir`

Create a directory (and any missing parents)

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `path` | query | yes | `string` | Workspace-relative path |

**Responses**

- `204`: (no body)
- `400`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/workspaces/{workspace_id}/files/download`

Download a file's raw bytes

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `path` | query | yes | `string` | Workspace-relative path |

**Responses**

- `200`: (no body)
- `400`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/workspaces/{workspace_id}/files/info`

Get info for a single file or directory

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `path` | query | yes | `string` | Workspace-relative path |

**Responses**

- `200`: `FileEntry`
- `400`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/workspaces/{workspace_id}/files/move`

Move or rename a file or directory within the workspace

Move / rename ``src`` to ``dst`` within one workspace.  Query params ``src`` + ``dst`` mirror the other file endpoints' use of ``path``. The backend enforces the safety envelope (root-relative, no reserved-tree escape, no clobber of an existing ``dst``, no dir-into-its- own-descendant); violations surface as 400 / 404 / 409. Backends that do not implement move return 501.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `src` | query | yes | `string` | Source workspace-relative path |
| `dst` | query | yes | `string` | Destination workspace-relative path |

**Responses**

- `204`: (no body)
- `400`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/workspaces/{workspace_id}/files/read`

Read a file's content

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `path` | query | yes | `string` | Workspace-relative path |
| `encoding` | query | no | one of `text`, `base64` | How to encode the response payload. ``text`` UTF-8 decodes the bytes; ``base64`` returns the raw bytes as base64. |

**Responses**

- `200`: `FileReadResponse`
- `400`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/workspaces/{workspace_id}/files/tree`

Return a one-level directory tree

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `path` | query | no | `string` | Workspace-relative path |
| `depth` | query | no | `integer` | Tree depth (only depth=1 is supported; deeper values are accepted but treated as 1) |
| `hidden` | query | no | `boolean` | Include hidden entries (the runtime's .state and .tmp trees; admins only) |

**Responses**

- `200`: `object`
- `400`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`
