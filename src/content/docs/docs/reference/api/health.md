---
title: "health REST API of Primer"
description: "All 2 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 21
---

## `GET /v1/health`

Process health

Answer 200 whenever this process is serving HTTP.  That is all it proves: it reads in-process state only, so it stays 200 with the database gone (``/v1/ready`` is the database check). Consumed by the container ``HEALTHCHECK`` and by the deployment's Kubernetes readiness probe.

**Responses**

- `200`: `HealthStatus`

## `GET /v1/ready`

Database reachability

Report whether the database answers a real round-trip.  Unlike ``/v1/health`` (in-process state only, so it stays 200 with the database gone), this issues one ``SELECT 1`` through the storage provider. 200 when it answers, 503 with the same body shape when it does not, so a monitor reading only the status code gets the truth.  DELIBERATELY NOT WIRED TO ANY KUBERNETES PROBE. Reread this before changing that:  * Readiness: the deployment runs a single API replica, and its   HTTPRoute sends all traffic to that one Service. Failing readiness   on a database blip empties the Endpoints list and turns a   recoverable error (the app keeps serving its own 500s and heals the   moment the database returns) into a hard outage with only a bare   gateway 503 to show for it. Readiness exists to route AROUND a bad   instance; with one replica there is nowhere to route. * Startup: with the database unreachable at boot the lifespan raises   and the process exits (``storage_provider.initialize()`` is   unconditional), so kubelet's restart policy already produces the   crash loop with no probe involved. There is no "running but   database-less" state for a startup probe to observe. * The slow-but-not-down boot window is already closed by the HTTP   readiness probe on ``/v1/health``: it cannot answer until the   lifespan, including pool init, has completed.  What would make wiring readiness to this safe: more than one API replica, so a pod that loses the database has a healthy sibling to shed traffic to.

**Responses**

- `200`: `ReadyStatus`
- `503`: `ReadyStatus`
