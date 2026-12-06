---
title: "admin toolset reference"
description: "All 2 tools of the admin toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `admin__admin_list_user_tokens`

List the API tokens a given user has created, with their names, prefixes, scopes and lifecycle timestamps; token values are never shown.

| Field | Type | Required | Description |
|---|---|---|---|
| `user_id` | string | yes | - |

## `admin__admin_revoke_user_token`

Revoke one of another user's API tokens so it stops working; the call is idempotent, so repeating it after the token is already revoked still succeeds.

| Field | Type | Required | Description |
|---|---|---|---|
| `user_id` | string | yes | - |
| `token_id` | string | yes | - |
