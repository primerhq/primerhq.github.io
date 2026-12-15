---
title: "workspace_events toolset reference"
description: "The 1 tool of the workspace_events toolset on Primer, with its scoped id, purpose and input fields, generated from the pinned release."
---

## `workspace_events__list_workspace_events`

Read the most-recent tap events across all of a workspace's sessions (a bounded backfill).

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | Workspace id |
| `limit` | integer | no | Maximum number of most-recent events to return, aggregated across all of the workspace's sessions. |
