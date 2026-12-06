---
title: "yields REST API of Primer"
description: "All 3 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 60
---

## `GET /v1/sessions/{session_id}/ask_user/pending`

Get the pending ask_user prompt (404 if none)

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `session_id` | path | yes | `string` | - |

**Responses**

- `200`: `AskUserPendingResponse`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/sessions/{session_id}/ask_user/respond`

Submit a response to a pending ask_user prompt

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `session_id` | path | yes | `string` | - |

**Request body**

`AskUserRespondBody` (application/json)

**Responses**

- `202`: `object`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/sessions/{session_id}/yields/{tool_call_id}/cancel`

Cancel one in-flight yield (tool-agnostic)

Cancel a single yield without terminating the whole session.  An ``_approval`` gate is the exception to "tool-agnostic": its cancel payload is classified as a REJECTION, so cancelling it IS deciding it. It is therefore judged by the same approver check as the respond route (403 ``approver_mismatch`` for a user the gate's stamped spec does not admit), before anything is published. The spec is read from the pending entry resolved by ``tool_call_id`` (the one that carries the stamp), NOT from the top-level ``yielded`` projection, which for a graph park whose primary is a ToolCall node's approval holds ``original_call`` only. A graph park's top-level ``tool_name`` is ``"_approval"`` whatever its primary is, so only an entry whose own kind is ``_approval`` is judged (an agent's ``ask_user`` yield or an external wait is cancelled by its owner as before). A park that claims to be an approval but resolves to no entry is admin-only.  Every cancel, of any yield, first passes the access gate (P2 Task 3): full on the workspace the session lives in (it inherits its access), whatever an approval's spec admits. A cancel is the person's input into the run: the tool's result carries their ``reason`` and the turn goes on, so a Skip of an ``ask_user`` answers it and a Skip of an approval rejects it.  Distinct from cancel-session (§9.2 of the spec): the tool's resume hook IS called with a :class:`YieldCancelled` payload and the agent's turn continues. If the session is already terminating via cancel-session (``cancel_requested=True``), this endpoint returns 409 - there's no point asking a tool to gracefully continue when the session is about to die anyway.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `session_id` | path | yes | `string` | - |
| `tool_call_id` | path | yes | `string` | - |

**Request body**

`CancelYieldedToolBody` (application/json)

**Responses**

- `202`: `object`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
