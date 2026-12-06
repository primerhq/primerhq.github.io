---
title: "workers REST API of Primer"
description: "All 5 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 48
---

## `GET /v1/workers`

List registered workers

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`

## `POST /v1/workers/purge_dead`

Remove every dead worker from the registry

Bulk-remove all workers currently in the ``dead`` state.  Dead workers are rows the scheduler reaped after they stopped heart-beating; they never come back on their own, so this frees the registry of accumulated tombstones. Returns the number removed. Active/draining workers are never touched.

**Responses**

- `200`: `object`
- `401`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/workers/stats`

Per-lane task counters read from the in-process instruments

Aggregate ``worker_tasks_total`` + ``worker_task_duration_seconds``.  The workers page needs numbers, not Prometheus exposition text: the text format is a scrape target, not a UI API (12-s7-design.md section 6). Values are this process's own instruments, so a multi-process deployment reports per-process figures, exactly like /v1/health's worker_pool block.

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`

## `DELETE /v1/workers/{worker_id}`

Remove a single dead worker from the registry

Deregister one worker: only if it is ``dead``.  Refuses (409) to remove an ``active`` or ``draining`` worker: those are still (or soon to be) doing work and their rows are managed by the heartbeat/drain lifecycle. Unknown ids are 404.  The removal keeps this process's registration of the worker: a worker that is in fact still running here (its row was only marked dead by a peer's boot sweep) is re-registered by its next heartbeat, so the row reappears within one heartbeat interval. The registration is forgotten only by the worker pool's own deregistration on shutdown.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `worker_id` | path | yes | `string` | - |

**Responses**

- `204`: (no body)
- `401`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/workers/{worker_id}/drain`

Mark a worker as draining (other workers take over its sessions)

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `worker_id` | path | yes | `string` | - |

**Responses**

- `204`: (no body)
- `401`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`
