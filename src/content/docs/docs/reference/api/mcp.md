---
title: "mcp REST API of Primer"
description: "All 3 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 25
---

## `GET /v1/mcp_exposure`

Get Exposure Endpoint

Return the singleton row, lazily creating it on first call.

**Responses**

- `200`: (no body)

## `PUT /v1/mcp_exposure`

Update Exposure Endpoint

Mutate the singleton row.  Unknown scoped ids raise 422 ``tool_unknown``; ids blocked by the safety floor raise 422 ``tool_not_exposable`` carrying the denial reason so the UI can render a meaningful error toast.

**Request body**

`UpdateExposureBody` (application/json)

**Responses**

- `200`: (no body)
- `422`: `HTTPValidationError`

## `GET /v1/mcp_exposure/available`

Available Tools Endpoint

Enumerate every catalogue tool with exposability + allowlist flags.  Powers the operator console table - each row carries the scoped id, owning toolset, free-form description, the :func:`is_exposable` verdict (with denial reason when blocked), and whether the tool is in the live allowlist. Broken toolset providers are logged + skipped by the service layer so a single failing enumerator never blanks the picker.

**Responses**

- `200`: (no body)
