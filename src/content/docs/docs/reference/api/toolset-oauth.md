---
title: "toolset OAuth REST API"
description: "All 4 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 41
---

## `GET /v1/toolsets/{toolset_id}/oauth/callback`

Complete Toolset Sign In

Finish a browser sign-in (public: the authorization server sends the browser here). It must come back to the browser that started it: a request without that browser's ``primer_mcp_oauth`` cookie is ``invalid_state``, and the sign-in stays open for its own browser. The tokens are the sign-in of the person who started it, written only when that person still exists, is enabled and full, and may still use the toolset, and when no other person is signed in on this request (Decision 5); otherwise ``invalid_state`` and nothing is written.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `toolset_id` | path | yes | `string` | - |
| `code` | query | no | `string` | - |
| `state` | query | no | `string` | - |
| `error` | query | no | `string` | - |
| `error_description` | query | no | `string` | - |

**Responses**

- `200`: (no body)
- `400`: `ProblemDetails`
- `500`: `ProblemDetails`
- `502`: `ProblemDetails`
- `504`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/toolsets/{toolset_id}/oauth/disconnect`

Disconnect Toolset Sign In

End the caller's own browser sign-in (other people's stay), or the shared client-credentials one (FULL on the toolset).

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `toolset_id` | path | yes | `string` | - |

**Responses**

- `200`: `ToolsetAuthStatus`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `502`: `ProblemDetails`
- `504`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/toolsets/{toolset_id}/oauth/start`

Start Toolset Sign In

Start the caller's own browser sign-in (any full user who may use the toolset), or connect the shared client-credentials one (FULL on the toolset), which connects at once. A browser sign-in answers the authorize URL and sets the ``primer_mcp_oauth`` cookie, which binds the sign-in to this browser: the callback refuses one that does not carry it. Only FULL on the toolset may replace its client registration (review finding 1): below it, a start from another address than the registered one is a 409 that names it.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `toolset_id` | path | yes | `string` | - |

**Responses**

- `200`: `SignInStart`
- `400`: `ProblemDetails`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `502`: `ProblemDetails`
- `504`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/toolsets/{toolset_id}/oauth/status`

Toolset Sign In Status

The caller's own sign-in status (the shared one for client credentials), for anyone who may use the toolset.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `toolset_id` | path | yes | `string` | - |

**Responses**

- `200`: `ToolsetAuthStatus`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`
