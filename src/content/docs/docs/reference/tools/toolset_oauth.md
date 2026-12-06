---
title: "toolset_oauth toolset reference"
description: "All 4 tools of the toolset_oauth toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `toolset_oauth__complete_toolset_sign_in`

Finish a browser sign-in: the authorization server's callback that trades the code for the toolset's tokens.

| Field | Type | Required | Description |
|---|---|---|---|
| `toolset_id` | string | yes | - |
| `code` | string | no | - |
| `state` | string | no | - |
| `error` | string | no | - |
| `error_description` | string | no | - |

## `toolset_oauth__disconnect_toolset_sign_in`

End a toolset's sign-in: the caller's own browser one (other people's stay), or the shared client-credentials one.

| Field | Type | Required | Description |
|---|---|---|---|
| `toolset_id` | string | yes | - |

## `toolset_oauth__start_toolset_sign_in`

Start the caller's own browser sign-in of an MCP toolset, or connect its shared client-credentials sign-in at once.

| Field | Type | Required | Description |
|---|---|---|---|
| `toolset_id` | string | yes | - |

## `toolset_oauth__toolset_sign_in_status`

Read a toolset's sign-in status: the caller's own for a browser sign-in, the shared one for client credentials.

| Field | Type | Required | Description |
|---|---|---|---|
| `toolset_id` | string | yes | - |
