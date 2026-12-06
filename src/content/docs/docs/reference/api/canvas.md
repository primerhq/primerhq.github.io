---
title: "canvas REST API of Primer"
description: "All 6 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 7
---

## `GET /v1/canvas_settings`

Read the canvas settings

The stored canvas settings, or the defaults when an operator has saved none.

**Responses**

- `200`: `CanvasSettings`
- `500`: `ProblemDetails`

## `PUT /v1/canvas_settings`

Replace the canvas settings

Replace the canvas settings with ``body`` (a field left out takes its default; the id is always the settings row's).

**Request body**

`CanvasSettingsBody` (application/json)

**Responses**

- `200`: `CanvasSettings`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/workspaces/{workspace_id}/sessions/{session_id}/canvas`

Clear a session's canvas

Empty the canvas (an operator's ``clear`` batch). Full on the session's workspace (P2 Task 3) before anything is written.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Responses**

- `200`: `CanvasApplyResponse`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/workspaces/{workspace_id}/sessions/{session_id}/canvas`

Read a session's canvas

The canvas of a session; a session without one has the empty canvas (reading never creates it, nor marks an event read).  The JSON view carries the values and the newest events WITH what the users entered: the canvas is part of the shared session read (see the module docstring). Access (P2 Task 3): reading it needs read on the session's workspace; a stranger answers the session's missing-row text.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |
| `format` | query | no | one of `json`, `lang` | `json` (the console's view) or `lang` (a Canvas Lang program). |
| `full` | query | no | `boolean` | Write Html bodies out in full in the `lang` program instead of `...`. |

**Responses**

- `200`: `CanvasView \| CanvasLangView`
- `404`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/workspaces/{workspace_id}/sessions/{session_id}/canvas/events`

Record a person's click or choice on a session's canvas

Record what a person did and deliver it to the agent by the session's state (``wait``, ``woken``, ``queued`` or ``recorded``).  A click drives the session like a steer, so the access gate comes first (full on the session's workspace, P2 Task 3), then an ENDED session is refused (409 ``session_ended``) before anything is recorded. A refused event is 422 with its ``code`` (``unknown_element``, ``kind_not_allowed``, ``invalid_value``, ``element_disabled``) or 429 (``rate_limited``: the waking events of a minute; ``silent_rate_limited``: the others), and nothing is recorded. The body is bounded before it is read (413).  A retried POST (its ``client_event_id`` recorded already) records nothing. Its event is delivered again only when it wakes the agent, the agent has not read it, no queued steer carries it and the stored event is older than the redelivery grace (about 30 s): inside the grace the first POST's delivery may still be running, so the retry answers ``recorded`` and redelivers nothing (W57c); older than it, the first POST's delivery failed, so the click must not be lost. A read event was delivered (``recorded``), a queued one waits (``queued``), a silent one waits in the canvas for the next digest (``recorded``), and one the ring no longer holds cannot be delivered (``recorded``).

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Request body**

`CanvasEventBody` (application/json)

**Responses**

- `202`: `CanvasEventAccepted`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `413`: `ProblemDetails`
- `422`: `ProblemDetails`
- `429`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/workspaces/{workspace_id}/sessions/{session_id}/canvas/ops`

Apply an operator's batch to a session's canvas

Apply ``source`` or ``ops`` as one atomic batch (source ``operator``, by the caller). 422 ``canvas_invalid`` names every bad line or op and applies nothing; 409 ``canvas_rev_conflict`` when ``base_rev`` is stale, with the users' changes since; full on the session's workspace (P2 Task 3) before anything is read or written.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Request body**

`CanvasOpsBody` (application/json)

**Responses**

- `200`: `CanvasApplyResponse`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
