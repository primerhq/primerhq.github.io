---
title: "toolsets REST API of Primer"
description: "All 12 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 42
---

## `GET /v1/toolsets`

List Toolset

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `q` | query | no | `string` | Case-insensitive substring match over the entity's searchable fields. Ignored when the entity declares no searchable fields. |
| `limit` | query | no | `integer` | Page size. |
| `offset` | query | no | `integer` | Offset pagination cursor. Mutually exclusive with `cursor`. |
| `cursor` | query | no | `string` | Cursor pagination token from the previous page. |
| `order_by` | query | no | `array` | Repeat the parameter for multi-field sort: ``?order_by=name:asc&order_by=id:desc``. Bare ``?order_by=name`` defaults to ascending. |

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/toolsets`

Create Toolset

**Request body**

`Toolset` (application/json)

**Responses**

- `201`: `Toolset`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/toolsets/find`

Find Toolset with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/toolsets/{entity_id}`

Delete Toolset

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/toolsets/{entity_id}`

Get Toolset by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `Toolset`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/toolsets/{entity_id}`

Replace Toolset

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `Toolset`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/toolsets/{entity_id}/access`

Who Toolset is shared with

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `AccessView`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/toolsets/{entity_id}/access`

Change who Toolset is shared with (owners only)

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`AccessUpdate` (application/json)

**Responses**

- `200`: `AccessView`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/toolsets/{toolset_id}/invalidate`

Invalidate cached toolset provider

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `toolset_id` | path | yes | `string` | Toolset id |

**Responses**

- `204`: (no body)
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/toolsets/{toolset_id}/runtime`

Runtime facts about a toolset: isolation level and derived tools

What a python toolset actually is at runtime.  ``isolation_level`` is what a call from a LOCAL workspace ENFORCES (not what the strongest backend could): ``rlimit-only`` bounds CPU and memory but stops neither filesystem reads nor egress, and the console shows that rather than a generic "sandboxed" badge.  A call from a container/k8s workspace runs in that workspace's own sandbox instead: ``container_isolation`` is true where this deployment wires the per-call sandbox resolver, and ``image`` is the runner image the toolset names (informational: the running workspace's image comes from its template).

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `toolset_id` | path | yes | `string` | Toolset id |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/toolsets/{toolset_id}/tools`

List tools currently exposed by a toolset

Enumerate the toolset's tools from the live provider.  An MCP toolset that signs in with OAuth and has no usable sign-in for the caller (a browser sign-in is each person's own; client credentials are shared: never connected, signed out, its settings changed) answers 409 ``/errors/mcp-sign-in-required`` with ``extensions.toolset_id`` and ``extensions.reason``: the caller connects a browser sign-in for themselves from the console, someone with full access connects client credentials (``POST /v1/toolsets/{toolset_id}/oauth/start``). No consent URL is served here.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `toolset_id` | path | yes | `string` | Toolset id |

**Responses**

- `200`: `object`
- `401`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `502`: `ProblemDetails`
- `504`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/toolsets/{toolset_id}/validate`

Dry-run: what would this source register, and what is wrong with it

Analyse candidate source WITHOUT saving it.  The editor needs the registrar's verdict while the operator is still typing. Until this existed the only way to learn that a docstring was malformed was to save, which meant every mistake round-tripped through a write to the stored toolset.  Always 200: a source that cannot register is the normal case here, not an HTTP error. ``ok`` distinguishes them. (The PUT path still 422s - there, invalid source is a rejected write.) A source over the registrar's :data:`MAX_PYTHON_TOOLSET_SOURCE_BYTES` cap is refused with a 413 before anything is parsed; the parse itself runs off the event loop.  Safe by construction: :func:`register_module_report` walks the AST and never imports or executes the module, which is the same property that lets the save path validate untrusted source.  Per-tool, not first-failure: a module with 2 bad functions and 3 good ones reports all 5 verdicts. Top-level ``error`` is reserved for MODULE-level problems (bad syntax, a dangling ``@resumes`` reference) that abort before any function-level analysis is possible; a per-function failure instead shows up as ``ok: false`` on that one entry in ``tools``, alongside the others.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `toolset_id` | path | yes | `string` | Toolset id |

**Request body**

`ValidatePythonSourceBody` (application/json)

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `413`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`
