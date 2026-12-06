---
title: "admin-users REST API of Primer"
description: "All 5 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 2
---

## `GET /v1/admin/users`

List user accounts

**Responses**

- `200`: `AdminUserListResponse`

## `POST /v1/admin/users`

Provision a user account

**Request body**

`AdminUserCreateBody` (application/json)

**Responses**

- `201`: `AdminUserOut`
- `422`: `HTTPValidationError`

## `DELETE /v1/admin/users/{user_id}`

Delete a user account

Delete an account, handing over what it owned (access-control Phase 6 Task 1).  The sequence is idempotent: the last-admin guard, then the account is disabled (new requests refused, sessions ended), then its sharing is handed over (:func:`primer.access.lifecycle.hand_over`: sole-owned rows to the deleting admin, its grants dropped everywhere, the triggers that run as it disabled), then its MCP sign-ins are forgotten, then the row is deleted. A failure part way leaves a disabled account that still names its leftovers; repeating the DELETE finishes the job.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `user_id` | path | yes | `string` | User id. |

**Responses**

- `204`: (no body)
- `422`: `HTTPValidationError`

## `GET /v1/admin/users/{user_id}`

Get a user account by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `user_id` | path | yes | `string` | User id. |

**Responses**

- `200`: `AdminUserOut`
- `422`: `HTTPValidationError`

## `PATCH /v1/admin/users/{user_id}`

Update a user account (partial)

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `user_id` | path | yes | `string` | User id. |

**Request body**

`AdminUserUpdateBody` (application/json)

**Responses**

- `200`: `AdminUserOut`
- `422`: `HTTPValidationError`
