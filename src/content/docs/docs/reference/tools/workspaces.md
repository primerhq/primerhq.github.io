---
title: "workspaces toolset reference"
description: "All 34 tools of the workspaces toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `workspaces__cancel_workspace_session`

Hard-cancel a session; it transitions to ended with reason cancelled.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |

## `workspaces__create_workspace`

Materialise a new Workspace from a template: the backend builds the live instance and the row is persisted.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | no | - |
| `template_id` | string | yes | - |
| `overrides` | WorkspaceTemplateOverrides | no | - |

## `workspaces__create_workspace_provider`

Create a new WorkspaceProvider.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | WorkspaceProvider | yes | WorkspaceProvider body. |

## `workspaces__create_workspace_session`

Start a session that runs an agent or graph inside a workspace.

| Field | Type | Required | Description |
|---|---|---|---|
| `priority` | integer | no | Omit to inherit the calling session's priority, or use 0 on a direct start. |
| `workspace_id` | string | yes | - |
| `binding` | AgentSessionBinding \| GraphSessionBinding | yes | - |
| `initial_instructions` | string | no | - |
| `base_prompt` | string | no | Optional launch-time base prompt: standing instructions this session's own agent(s) follow on every turn, assembled at the head of the session's system prompt. |
| `auto_start` | boolean | no | - |
| `autonomous` | boolean | no | - |
| `graph_input` | any | no | - |
| `parent_session_id` | string | no | - |
| `metadata` | object | no | - |

## `workspaces__create_workspace_template`

Create a new WorkspaceTemplate: the recipe a workspace is materialised from.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | WorkspaceTemplate | yes | WorkspaceTemplate body. |

## `workspaces__delete_workspace`

Destroy a Workspace, freeing both backend resources AND the persisted row.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id. |

## `workspaces__delete_workspace_file`

Delete a file or empty directory in a workspace.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `path` | string | yes | - |

## `workspaces__delete_workspace_provider`

Delete a WorkspaceProvider by id, dropping its cached backend instance.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id. |

## `workspaces__delete_workspace_template`

Delete a WorkspaceTemplate by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id. |

## `workspaces__find_sessions`

Find sessions across the workspaces you can read, by workspace, agent, state or initiator.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | no | - |
| `agent_id` | string | no | - |
| `state` | one of `waiting`, `running`, `parked`, `ended` | no | - |
| `initiated_by` | string | no | The initiating principal's id (PrincipalRef. |
| `limit` | integer | no | - |

## `workspaces__get_workspace`

Fetch one Workspace row by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id. |

## `workspaces__get_workspace_file_info`

Fetch the FileEntry for a single path (file, dir or symlink).

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `path` | string | yes | - |

## `workspaces__get_workspace_log`

Fetch recent commits from the workspace's ``.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `limit` | integer | no | - |

## `workspaces__get_workspace_provider`

Fetch one WorkspaceProvider by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id. |

## `workspaces__get_workspace_session`

Get one session's state on a workspace.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |

## `workspaces__get_workspace_template`

Fetch one WorkspaceTemplate by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id. |

## `workspaces__interrupt_workspace_session`

Stop (interrupt) the turn a session is running without ending the session.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |

## `workspaces__list_my_sessions`

List the sessions in your own workspace with their state, so you can pick one to message.

| Field | Type | Required | Description |
|---|---|---|---|
| `state` | one of `waiting`, `running`, `parked`, `ended` | no | Only the sessions in this state (waiting, running, parked or ended); omit it for all of them. |
| `limit` | integer | no | How many sessions to return, newest first. |

## `workspaces__list_workspace_files`

List the files in a workspace at a path, with pagination.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `path` | string | no | - |
| `recursive` | boolean | no | - |
| `limit` | integer | no | - |
| `offset` | integer | no | - |

## `workspaces__list_workspace_provider_choices`

List the workspace providers you may use, by id, kind and label.

(no input)

## `workspaces__list_workspace_providers`

List the configured WorkspaceProviders with pagination.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | - |
| `offset` | integer | no | - |
| `cursor` | string | no | - |
| `order_by` | array | no | - |

## `workspaces__list_workspace_sessions`

List the sessions on a workspace, paginated.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `limit` | integer | no | - |
| `offset` | integer | no | - |

## `workspaces__list_workspace_templates`

List the WorkspaceTemplates you may read, with pagination.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | - |
| `offset` | integer | no | - |
| `cursor` | string | no | - |
| `order_by` | array | no | - |

## `workspaces__list_workspaces`

List the persisted Workspace rows you may read, with pagination.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | - |
| `offset` | integer | no | - |
| `cursor` | string | no | - |
| `order_by` | array | no | - |

## `workspaces__message_session`

Send a message to another session: an idle session starts its next turn with it, a busy one reads it at its next turn boundary.

| Field | Type | Required | Description |
|---|---|---|---|
| `session_id` | string | yes | The session to message: an id from list_my_sessions (your own workspace) or, with full access to the target's workspace, from find_sessions (any workspace). |
| `text` | string | yes | The message, 1 to 32,000 characters. |
| `mode` | one of `auto`, `if_idle` | no | auto delivers by the session's state (an idle session starts its next turn with it, a busy one reads it at its next turn boundary). |

## `workspaces__pause_workspace_session`

Pause a session: a running one finishes its current turn and starts no other until resumed; an idle or not yet started one is paused at once.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |

## `workspaces__read_workspace_file`

Read a workspace file's bytes.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `path` | string | yes | - |
| `encoding` | string | no | ``text`` (UTF-8 decode) or ``base64`` (binary as base64). |

## `workspaces__read_workspace_session_messages`

Read a session's recorded transcript (the messages log).

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |
| `after_seq` | integer | no | Return only records with seq above this (poll with the last seq you saw). |
| `limit` | integer | no | - |
| `offset` | integer | no | Skip this many records (from the end when ``tail`` is true), as the REST route. |
| `tail` | boolean | no | Return the most recent ``limit`` records instead of the oldest. |

## `workspaces__restart_workspace_session`

Re-open an ended session and re-invoke it on the same workspace.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |
| `input` | string | no | Optional new initial input for the re-opened session. |

## `workspaces__resume_workspace_session`

Start or resume a session: a paused, waiting or never started one goes running and is queued for its next turn.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |

## `workspaces__steer_workspace_session`

Send a user instruction to a session.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `session_id` | string | yes | - |
| `instruction` | string | yes | - |

## `workspaces__update_workspace_template`

Replace a WorkspaceTemplate row in full: the body is the new recipe.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | WorkspaceTemplate | yes | - |

## `workspaces__workspace_tap`

Drain a workspace's tap events for its in-scope sessions since the last cursor, then advance it.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `selector` | object | no | Optional TapSelector as a JSON object with optional ``sessions`` / ``events`` predicates. |
| `cursor` | string | no | Opaque resume token from a prior call's ``next_cursor``. |
| `limit` | integer | no | Maximum events to return in one drain (1..1000). |
| `wait_seconds` | number | no | Bounded long-poll. |

## `workspaces__write_workspace_file`

Replace (or create) a workspace file.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | - |
| `path` | string | yes | - |
| `content` | string | yes | File content; encoding selects interpretation. |
| `encoding` | string | no | ``text`` (UTF-8 encoded as-is) or ``base64`` (decoded to raw bytes). |
