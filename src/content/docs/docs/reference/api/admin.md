---
title: "admin REST API of Primer"
description: "All 2 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 1
---

## `GET /v1/admin/users/{user_id}/tokens`

List a user's API tokens (admin; plaintext omitted).

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `user_id` | path | yes | `string` | - |

**Responses**

- `200`: `ApiTokenListResponse`
- `422`: `HTTPValidationError`

## `DELETE /v1/admin/users/{user_id}/tokens/{token_id}`

Revoke a user's API token (admin). Idempotent.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `user_id` | path | yes | `string` | - |
| `token_id` | path | yes | `string` | - |

**Responses**

- `204`: (no body)
- `422`: `HTTPValidationError`
