---
title: "workspace-events REST API"
description: "All 1 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 50
---

## `GET /v1/workspaces/{workspace_id}/events`

Recent workspace-scoped tap events across all sessions (Studio activity backfill)

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | Workspace id |
| `limit` | query | no | `integer` | Maximum number of most-recent events to return, aggregated across all of the workspace's sessions. |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`
