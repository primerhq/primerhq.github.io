---
title: "workers toolset reference"
description: "All 5 tools of the workers toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `workers__delete_worker`

Remove one dead worker from the registry.

| Field | Type | Required | Description |
|---|---|---|---|
| `worker_id` | string | yes | - |

## `workers__drain_worker`

Mark a worker as draining so the other workers take over its sessions at the next turn boundary; the worker keeps finishing what it has started.

| Field | Type | Required | Description |
|---|---|---|---|
| `worker_id` | string | yes | - |

## `workers__list_workers`

List the registered workers with their host, capacity, last heartbeat and status.

(no input)

## `workers__purge_dead_workers`

Remove every dead worker from the registry in one call; active and draining workers are never touched.

(no input)

## `workers__worker_lane_stats`

Report per-lane task counters from this process's own instruments: tasks, duration sum and duration count per worker, lane kind and outcome.

(no input)
