---
title: "tokens REST API of Primer"
description: "All 6 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 38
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

## `GET /v1/auth/tokens`

List the caller's API tokens (plaintext omitted).

**Responses**

- `200`: `ApiTokenListResponse`

## `POST /v1/auth/tokens`

Create an API token. Plaintext returned ONCE.

**Request body**

`ApiTokenCreateBody` (application/json)

**Responses**

- `201`: `ApiTokenCreatedResponse`
- `422`: `HTTPValidationError`

## `DELETE /v1/auth/tokens/{token_id}`

Revoke an API token. Idempotent.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `token_id` | path | yes | `string` | - |

**Responses**

- `204`: (no body)
- `422`: `HTTPValidationError`

## `PUT /v1/auth/tokens/{token_id}`

Rename an API token.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `token_id` | path | yes | `string` | - |

**Request body**

`ApiTokenRenameBody` (application/json)

**Responses**

- `200`: `ApiTokenSummary`
- `422`: `HTTPValidationError`
