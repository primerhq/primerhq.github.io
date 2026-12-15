---
title: "users toolset reference"
description: "The 1 tool of the users toolset on Primer, with its scoped id, purpose and input fields, generated from the pinned release."
---

## `users__lookup_users`

Find users by username prefix, or resolve a list of user ids to their usernames.

| Field | Type | Required | Description |
|---|---|---|---|
| `q` | string | no | Username prefix, case-insensitive. |
| `limit` | integer | no | - |
| `ids` | string | no | Comma-separated user ids to name (the badges); at most 200. |
