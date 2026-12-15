---
title: "external_tools toolset reference"
description: "All 2 tools of the external_tools toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `external_tools__list_external_tool_calls`

List external tool call rows across sessions (the audit and orchestrator-poll view), optionally filtered and paged.

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | string | no | - |
| `session_id` | string | no | - |
| `chat_id` | string | no | - |
| `offset` | integer | no | - |
| `limit` | integer | no | - |

## `external_tools__session_pending`

List one session's pending external tool calls: the calls it raised that nobody has answered yet.

| Field | Type | Required | Description |
|---|---|---|---|
| `session_id` | string | yes | - |
