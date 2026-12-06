---
title: "workspace-sessions REST API"
description: "All 20 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 54
---

## `POST /v1/workspaces/{workspace_id}/main_session`

Ensure the caller's main operator session on a workspace

Get or create the caller's own main operator session on the workspace.  The console asks for it when it opens the default workspace (prime) with no address, and opens the result as a tab only when ``created`` is true, so only on the user's first login (pivot plan P2 task 14). The session runs as the caller: ``initiated_by`` carries the caller's role, so an admin's main session clears the admin role floor and a user's does not (A-20). 201 when this call created the row, 200 when it returned the caller's existing one; ``created`` says the same.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | Workspace id |

**Responses**

- `200`: `MainSessionOut`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/workspaces/{workspace_id}/sessions`

List sessions on a workspace

List the sessions of a workspace. Each item is the runtime slot with its lifecycle fields (status, ended_reason, ended_detail, ended_at) taken from the durable row, the one truth about how a session ended (``primer.session.slot_view``).

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | Workspace id |
| `limit` | query | no | `integer` | - |
| `offset` | query | no | `integer` | - |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/workspaces/{workspace_id}/sessions`

Create a new session attached to an agent or graph

Create a session bound to an agent or graph on this workspace.  Creation requires full workspace access and a valid agent or graph binding. Reserve the child ID, allocate its workspace slot, and flush any initial instructions before publishing the session. A graph's holder slot uses the synthetic agent ID ``graph:<graph_id>`` for its node agents' workspace tools.  One transaction commits the creation receipt and inserts the session in its initial state. With ``auto_start=True``, it inserts a running, claimable session with its start time. Scheduler notification and claim registration follow commit. With ``auto_start=False``, it inserts a created, idle session.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |

**Request body**

`SessionCreateBody` (application/json)

**Responses**

- `201`: `WorkspaceSession`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
- `503`: `ProblemDetails`

## `DELETE /v1/workspaces/{workspace_id}/sessions/{session_id}`

Permanently delete a session (auto-cancels non-RUNNING)

Permanently remove a session row + best-effort cleanup of its on-disk slot under ``<workspace>/.state/sessions/<sid>/``.  For CREATED/WAITING/PAUSED rows we transition to ENDED inline (no worker is holding the lease, so the cleanup is safe to do in this request). ENDED / FAILED / CANCELLED rows are removed as-is. RUNNING rows return 409 - a worker holds the lease and would write back to a deleted row; the caller must POST /cancel and wait for the worker to land in ENDED first. Pass ``?force=true`` to override (e.g. when the worker is provably dead).  The on-disk slot cleanup is best-effort: if the workspace is unreachable (e.g. its backing storage was wiped), the row is still removed.  404 as the session's missing-row text when the caller is a stranger to the session's workspace, and 403 when the caller holds a level below full (P2 Task 3: the session inherits its workspace's access): a delete ends a live session and, forced, cancels a running one, so it follows the Cancel route's gate, decided first as Cancel decides it (whatever the status), before anything is resolved, written or published.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |
| `force` | query | no | `boolean` | Force-delete a RUNNING session - bypass the 409 gate that normally protects against a worker writing back to a deleted row. Use only to evict orphaned / stuck rows where no worker is actually executing (e.g. after the previous API process died mid-turn). |

**Responses**

- `204`: (no body)
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/workspaces/{workspace_id}/sessions/{session_id}`

Get session state

Get the runtime view of a session: ``{info, status}``.  ``info`` is the on-disk slot (``session.json``) with its lifecycle fields (status, ended_reason, ended_detail, ended_at) taken from the durable ``WorkspaceSession`` row, the same one ``GET /v1/sessions/{id}`` serves, so the two routes cannot disagree about how a session ended (``primer.session.slot_view``). A slot with no row is served as it is.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | Workspace id |
| `session_id` | path | yes | `string` | Session id |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PATCH /v1/workspaces/{workspace_id}/sessions/{session_id}`

Rename a session (set its friendly display name)

Set (or clear) a session's friendly name.  Rewrites the ``name`` on the on-disk :class:`SessionInfo` (``session.json``) via :meth:`AgentSession.set_name` - the authoritative display source for the workspace sessions list - and best-effort mirrors it onto the scheduler-visible :class:`WorkspaceSession` row so the top-level ``GET /sessions/{id}`` read agrees. An empty / null name clears the label (the console falls back to the id). Returns the updated :class:`SessionInfo`.  Access (P2 Task 3): a rename is a full act in the session's workspace.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | Workspace id |
| `session_id` | path | yes | `string` | Session id |

**Request body**

`SessionRenameBody` (application/json)

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/workspaces/{workspace_id}/sessions/{session_id}/attach`

Detach a client from a session

Best-effort detach. The TTL covers a client that never calls it.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |
| `client_id` | query | yes | `string` | - |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/workspaces/{workspace_id}/sessions/{session_id}/attach`

Attach a client to a session (also the heartbeat)

Register (or refresh) a live client attachment for this session.  Turns STARTED while an attachment is live carry the client toolset (S3 spec section 4). ``attached_seq`` is the replay fence the caller must apply to delivery records: execute above it, render at or below.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Request body**

`SessionAttachBody` (application/json)

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/workspaces/{workspace_id}/sessions/{session_id}/binding`

Switch which agent or graph runs this session's next turn

Point a session at a different agent or graph.  An idle session switches immediately. A busy one queues the request and the drain checkpoint applies it before the next turn, so the running turn finishes under the binding it started with.  Gated like a steer (G3-01 / ticket 01a16a35-a788): the switch re-points what the session's next turn runs, so the caller drives the creator's automation. Access (P2 Task 3): full on the session's workspace (it inherits its access), before anything is written; a stranger answers the session's missing-row text, an admin is never refused. The workspace the URL names is the scope the route reads in: a session in another workspace, and a session that is not there at all, both answer 404 as an unknown id.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Request body**

`BindingSwitchBody` (application/json)

**Responses**

- `200`: `WorkspaceSession`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/workspaces/{workspace_id}/sessions/{session_id}/cancel`

Hard cancel - transitions to ENDED/cancelled

Hard cancel.  * For sessions no worker is leasing (CREATED / WAITING / PAUSED) we   transition directly to ENDED with ``ended_reason='cancelled'``. * For RUNNING sessions we set the cancel flag and publish the   ``session:{sid}:cancel`` event bus key - the engine-path worker's   ``_cancel_watcher`` (``primer/session/dispatch.py``) listens on   that key and preempts the running turn. We also call the   legacy ``scheduler.signal_cancel`` for backward compat with the   pre-engine claim path. * 409 when the session is already ENDED. * 404 as the session's missing-row text when the caller is a stranger   to its workspace, and 403 when the caller holds a level below full   (P2 Task 3: the session inherits its workspace's access), before   anything is written.  Delegates to :func:`primer.workspace.session_factory.cancel_session` so the REST route and the ``cancel_workspace_session`` MCP tool share one canonical path.  Access (P2 Task 3): a cancel is a full act in the session's workspace, which the session inherits; the rank floor under it is gone.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Responses**

- `200`: `WorkspaceSession`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/workspaces/{workspace_id}/sessions/{session_id}/compact`

Compact a session's history into a summary marker

Summarise the visible history and append the fold marker.  The summarising call takes seconds and runs OUTSIDE the session's lifecycle lock; the marker's seq is reserved under it, from a row re-read afterwards (S2a PR-5b). A steer that ran a turn and parked while the model was working moves ``last_seq`` and sets the park columns, so the reservation's fence (the route's own idle-unparked guard plus ``last_seq ==`` the row just re-read) rejects it, nothing is written, and the answer is 409 (a retry re-summarises) instead of the marker reusing the steer's seq and a whole-row write erasing its park.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Responses**

- `200`: `CompactSessionResponse`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `413`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/workspaces/{workspace_id}/sessions/{session_id}/interrupt`

Stop the in-flight turn but keep the session alive

Stop (interrupt) the running turn without ending the session.  RUNNING: flag ``interrupt_requested`` on the session row, then publish ``session:{sid}:cancel``. The worker running the turn stops it at its next wait for the model and lands the session in WAITING (alive). The bus message is the fast path (milliseconds); the flag is the durable one, which the worker re-reads every couple of seconds while the turn runs (``primer.session.dispatch._INTERRUPT_POLL_S``). So a publish that fails here is logged and counted but still answers 200: the Stop is delayed, not lost. Non-running: 200 no-op. ENDED: 409 (studio-agents-interact §4.4). PARKED (waiting on an approval, an answer or a timer): 409, and nothing is recorded, because no turn is running and a flag left on the row would kill the continuation after a later decision. RESUMABLE (the event fired and a worker is resuming the parked turn): 409 as well, with its own text, because a graph or subagent resume runs model calls inline. Access (P2 Task 3): full on the session's workspace (it inherits its access), before anything is recorded or published; a stranger answers the session's missing-row text.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Responses**

- `200`: `WorkspaceSession`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/workspaces/{workspace_id}/sessions/{session_id}/pause`

Soft pause request

Soft pause.  * For sessions that no worker is holding a lease on (CREATED /   WAITING) we transition directly to PAUSED. * For RUNNING sessions we set ``pause_requested=True`` on the row and   return - the worker observes the flag at the next turn boundary: a   turn not yet started goes PAUSED without running, and a turn in   flight finishes and leaves the row PAUSED with the flag still set   (ticket 01a16d9f; an autonomous session whose turn ends it still   ends). * 409 when the session is already ENDED. * 404 as the session's missing-row text when the caller is a stranger   to its workspace, and 403 when the caller holds a level below full   (P2 Task 3: the session inherits its workspace's access), before   anything is written: a pause stops a run the caller may not drive.  Delegates to :func:`primer.workspace.session_factory.pause_session`, the one path the ``pause_workspace_session`` tool takes too (ticket 01a16d3c-9984).  Access (P2 Task 3): a pause is a full act in the session's workspace, which the session inherits; the rank floor under it is gone.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Responses**

- `204`: (no body)
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `DELETE /v1/workspaces/{workspace_id}/sessions/{session_id}/pending_messages/{pending_id}`

Dismiss one queued follow-up steer

Drop a queued steer before a turn realizes it.  The console has offered this dismiss since the flag day (a failed turn otherwise leaves the queued follow-up parked forever), but the route never existed: the X on a queued chip threw client-side and the row was undismissable (BDD round 2, 2026-08-24).

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |
| `pending_id` | path | yes | `string` | - |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/workspaces/{workspace_id}/sessions/{session_id}/priority`

Set priority for the observed session park

Apply to the current park only. Read session detail again after a conflict.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Request body**

`ParkedPriorityBody` (application/json)

**Responses**

- `200`: `WorkspaceSession`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `503`: `ProblemDetails`

## `PUT /v1/workspaces/{workspace_id}/sessions/{session_id}/response_format`

Set or clear a session's persistent structured-output schema

Persist a schema for every later turn of this session.  Refused mid-turn: the in-flight turn already resolved its format, so accepting would suggest an effect this call cannot have.  The write is ONE field-scoped ``patch_if`` of ``response_format`` alone, fenced on the row's ``workspace_id`` (immutable, so the fence always holds): a turn, a park or a flag committed after the read is not written back over. The mid-turn refusal is decided on the row read, as before.  Access (P2 Task 3): full on the session's workspace (it inherits its access), before the mid-turn refusal.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Request body**

`ResponseFormatBody` (application/json)

**Responses**

- `200`: `WorkspaceSession`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/workspaces/{workspace_id}/sessions/{session_id}/restart`

Reset an ended session and re-invoke (reset-same-session + wake)

Re-open an ENDED session and invoke it (studio-agents-interact §5.3).  A person's Restart: it reopens a session an operator cancelled, which no tool call or other message does. Access (P2 Task 3): full on the session's workspace (it inherits its access), before anything is touched; a stranger answers the session's missing-row text.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Request body**

`RestartBody` (application/json)

**Responses**

- `200`: `WorkspaceSession`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/workspaces/{workspace_id}/sessions/{session_id}/resume`

Idempotent start-or-resume

Idempotent start-or-resume.  * No-op (200) when the session is already RUNNING. * Transitions CREATED (never started) / PAUSED / WAITING to RUNNING, stamps   ``started_at`` if unset, clears the pause flag, and enqueues with   the scheduler. * 409 when the session is ENDED. * 404 when the session's workspace is the caller's missing-row text (a   stranger to it), and 403 when the caller holds a level below full   (P2 Task 3: the session inherits its workspace's access), before   anything is written.  Delegates to :func:`primer.workspace.session_factory.resume_session`, the one path the ``resume_workspace_session`` tool takes too (ticket 01a16d3c-9984); its docstring holds the write's fencing.  Access (P2 Task 3): a resume is a full act in the session's workspace, which the session inherits; the rank floor under it is gone.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Responses**

- `200`: `WorkspaceSession`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/workspaces/{workspace_id}/sessions/{session_id}/rewind`

Rewind a session's visible history to a kept user_input

Cut a session's visible history back to an earlier user message.  Appends a rewind marker; nothing is deleted. The read-time replay walk drops what follows, so the cut is auditable and the log stays append-only.  Rejects unless the session is fully idle: rewinding under a running or parked turn would race the writer that turn is still using, and the seq the marker names could move underneath it. The marker's seq is RESERVED under the session's lifecycle lock, from a row re-read after the log read (S2a PR-5b): a steer that ran a turn and parked in that window moves ``last_seq`` and sets the park columns, so the reservation's fence (the route's own idle-unparked guard plus ``last_seq ==`` the row just re-read) rejects it, nothing is written, and the answer is 409 (a retry re-reads the log) instead of the marker reusing the steer's seq and a whole-row write erasing its park.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Request body**

`RewindBody` (application/json)

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/workspaces/{workspace_id}/sessions/{session_id}/steer`

Send a message - invoke / steer / resume (auto-wake)

Send a user message to a session and auto-wake it.  One input, four behaviours (studio-agents-interact §5.1): a message to a CREATED session invokes it; to a RUNNING/WAITING session it queues as the next turn (steer); to a PAUSED session it resumes; to an ENDED session it reopens it as a fresh invocation (divider + run). 409 only when an ENDED session is non-restartable (workspace_lost/force_deleted). Access (P2 Task 3): full on the session's workspace (it inherits its access), before anything is routed, written or announced; a stranger answers the session's missing-row text.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `workspace_id` | path | yes | `string` | - |
| `session_id` | path | yes | `string` | - |

**Request body**

`SteerBody` (application/json)

**Responses**

- `200`: `SteerSessionOut`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
