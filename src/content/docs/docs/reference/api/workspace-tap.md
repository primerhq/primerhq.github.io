---
title: "workspace-tap REST API"
description: "All 1 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 55
---

## `GET /v1/workspaces/{workspace_id}/tap`

Workspace Tap

Open a read-only SSE stream of :class:`TapEvent` frames for a workspace.  See the module docstring for the auth / selector / cursor contract.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `selector` | query | no | `string` | Optional TapSelector as base64url- or raw-JSON. Filters which sessions (``sessions`` predicate) and events (``events`` predicate) appear in the stream. |
| `cursor` | query | no | `string` | Optional resume cursor (opaque base64url token). The ``Last-Event-ID`` request header takes precedence when present. |

**Responses**

- `200`: (no body)
- `422`: `HTTPValidationError`
