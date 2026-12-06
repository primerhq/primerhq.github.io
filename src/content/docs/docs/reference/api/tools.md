---
title: "tools REST API of Primer"
description: "All 2 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 40
---

## `GET /v1/tools/catalogue`

Flat catalogue of every tool exposed by every reachable toolset

Return ordered picker items plus caller-visible coverage facts.  Each ``id`` is scoped as ``<toolset_id>__<tool_name>``. Toolsets that fail to enumerate (unreachable MCP server, missing OAuth consent, search subsystem not bootstrapped) are skipped silently so one broken provider doesn't blank the whole picker. Failures are logged at WARNING for operator visibility.  New metadata is additive: admin REST mappings and reviewed skips are role-filtered independently of the existing item list. Exposure and operation totals are admin-only; approval describes the shipped default.

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`

## `GET /v1/tools/search`

Rank the tools whose call name or description carries the query words

The curated mapping of ``system__search_tools``: the tool's own answer over the live catalogue.  Each query word is matched against the tools' call names (``<toolset>__<tool>`` split on ``_``, weight 3) and descriptions (weight 1), with a plural word also tried as singular; the zero-score tools are dropped and the rest ranked by score, then call name. The body is ``{"tools": [...], "total": <matches before the limit>}`` with the same rows the tool returns (scoped id, one-sentence summary, required_role, pauses_turn, needs_workspace). A query outside 1..200 characters is a 422, as the argument model's own bounds say.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `q` | query | yes | `string` | Words to match (plain words, no regex) |
| `limit` | query | no | `integer` | - |

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`
