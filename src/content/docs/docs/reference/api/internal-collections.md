---
title: "internal-collections REST API"
description: "All 5 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 22
---

## `POST /v1/internal_collections/bootstrap`

Start (or restart) the bootstrap pipeline

Enable semantic search on the system collection and index it.  S2: the old asynchronous bootstrap pipeline is gone. Enabling runs inline and returns the outcome, so there is nothing to poll and no in-flight row to race on. The system collection itself is regenerated unconditionally at startup and is readable without any of this; this toggle governs vectorisation only.

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/internal_collections/bootstrap/status`

Current bootstrap progress / lifecycle state

Return the singleton status row.  Always returns 200 - when no bootstrap has ever run, a synthetic ``status='idle'`` row is returned so the UI doesn't need to distinguish "no row yet" from "row says idle".

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`

## `DELETE /v1/internal_collections/config`

Clear the internal collections subsystem config

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`

## `GET /v1/internal_collections/config`

Read the internal collections subsystem config

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `allow_missing` | query | no | `boolean` | Answer 200 {"configured": false} instead of 404 when the subsystem is not configured. For a caller (the console) that probes this route on every open and treats "not configured" as an ordinary state: a 404 is logged by the browser as an error. Does not change the answer for a configured subsystem. |

**Responses**

- `200`: `InternalCollectionsConfig \| InternalCollectionsNotConfigured`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/internal_collections/config`

Activate / re-configure the internal collections subsystem

**Request body**

`InternalCollectionsConfigBody` (application/json)

**Responses**

- `200`: `InternalCollectionsConfig`
- `404`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
