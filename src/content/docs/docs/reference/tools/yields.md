---
title: "yields toolset reference"
description: "All 3 tools of the yields toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `yields__get_ask_user_pending`

Read the prompt a session is parked on while awaiting a human answer: the ask_user question, its reply schema, and its gate id.

| Field | Type | Required | Description |
|---|---|---|---|
| `session_id` | string | yes | - |

## `yields__post_ask_user_respond`

Submit the operator's reply to a pending ask_user prompt and wake the session with it.

| Field | Type | Required | Description |
|---|---|---|---|
| `session_id` | string | yes | - |
| `body` | AskUserRespondBody | yes | - |

## `yields__post_cancel_yielded_tool`

Cancel one in-flight yield (any kind: sleep, file watch, ask_user, approval, external wait) without terminating the session.

| Field | Type | Required | Description |
|---|---|---|---|
| `session_id` | string | yes | - |
| `tool_call_id` | string | yes | - |
| `body` | CancelYieldedToolBody | no | - |
