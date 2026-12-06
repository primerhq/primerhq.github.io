---
title: "other REST API of Primer"
description: "All 3 untagged operations of the Primer REST API, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 61
---

## `GET /v1/tools`

List every tool currently exposed by every registered toolset (built-in + user-defined).

Fan out across every reachable toolset and return a single flat catalogue keyed by toolset.  Powers the operator console's per-tool agent picker - without this, the UI would have to issue one ``/toolsets/{id}/tools`` request per toolset to populate the search box.  Failure tolerance: a toolset that 401s, 5xxs, or just times out is reported with ``available: false`` and the failure reason instead of bringing down the whole catalogue. The UI shows the rest of the picker so one broken MCP server doesn't block the operator from configuring an agent.

**Responses**

- `200`: `object`

## `GET /v1/toolsets/builtin`

List the built-in toolsets an agent can bind

Every listed id is answered by ``ProviderRegistry.get_toolset`` without storage, so every card opens its detail. The ``collections`` item also carries ``internal_search`` (tri-state, see :func:`_internal_search_on`).

**Responses**

- `200`: `object`

## `GET /v1/toolsets/{toolset_id}`

Get a toolset (built-in synthesised, user-defined from storage)

GET /v1/toolsets/{id}.  Reserved (built-in) toolsets don't have rows in the ``Toolset`` storage backend - they're singletons on the ProviderRegistry - so a naive CRUD .get() returns 404 for them, breaking the console's detail page. This shim synthesises a Toolset-shaped response for every id in ``RESERVED_TOOLSET_IDS`` and falls back to the storage row for everything else.  Registered on ``builtin_toolsets_router`` which is included BEFORE the CRUD-generated ``toolset_router`` in ``primer/api/app.py``, so this route shadows the CRUD GET-by-id. User-defined ids fall through here too (we delegate to storage), so the CRUD route is effectively never hit for GET-by-id; that's intentional.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `toolset_id` | path | yes | `string` | Toolset id |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`
