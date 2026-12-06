---
title: "admin_users toolset reference"
description: "All 5 tools of the admin_users toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `admin_users__create_admin_user`

Create a user account with a username, role and optional email: supply a password, ask the server to generate one, or leave the account password-less (for example, SSO-only).

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | AdminUserCreateBody | yes | - |

## `admin_users__delete_admin_user`

Delete a user account: it is disabled, its sharing is handed over (sole-owned rows go to the deleting admin, its grants are dropped everywhere, its triggers stop running), its sign-ins are forgotten, and the row is removed.

| Field | Type | Required | Description |
|---|---|---|---|
| `user_id` | string | yes | User id. |

## `admin_users__get_admin_user`

Read one user account by its id.

| Field | Type | Required | Description |
|---|---|---|---|
| `user_id` | string | yes | User id. |

## `admin_users__list_admin_users`

List every user account in the deployment, with its role, state and login timestamps.

(no input)

## `admin_users__update_admin_user`

Change parts of a user account: email, role, disabled state, or a password (supplied or server-generated).

| Field | Type | Required | Description |
|---|---|---|---|
| `user_id` | string | yes | User id. |
| `body` | AdminUserUpdateBody | yes | - |
