---
title: "mcp toolset reference"
description: "All 3 tools of the mcp toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `mcp__available_tools`

List every catalogue tool with its exposability verdict and whether the live allowlist admits it.

(no input)

## `mcp__get_exposure`

Read the MCP exposure setting: whether the MCP endpoint is on, its mode, and which tools it exposes.

(no input)

## `mcp__update_exposure`

Change the MCP exposure setting: enable or disable the endpoint, switch its mode, or replace the allowed-tools list.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | UpdateExposureBody | yes | - |
