---
title: "external-tools REST API"
description: "All 2 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 19
---

## `GET /v1/external_tool_calls`

Global external tool call list (audit + orchestrator poll)

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `status` | query | no | `string` | - |
| `session_id` | query | no | `string` | - |
| `chat_id` | query | no | `string` | - |
| `offset` | query | no | `integer` | - |
| `limit` | query | no | `integer` | - |

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/sessions/{session_id}/external_tools/pending`

Pending external tool calls for one session

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `session_id` | path | yes | `string` | - |

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`
