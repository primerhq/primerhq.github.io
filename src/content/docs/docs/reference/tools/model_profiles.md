---
title: "model_profiles toolset reference"
description: "All 3 tools of the model_profiles toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `model_profiles__find`

Find the ModelProfile rows matching a predicate tree, as a page.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `model_profiles__get_access`

Show how a model profile is shared: who may use it, whether it is public, and the caller's own level.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `model_profiles__put_access`

Replace how a model profile is shared: its use grants and public flag in one write.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |
