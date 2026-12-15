---
title: "semantic_search_providers toolset reference"
description: "All 5 tools of the semantic_search_providers toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `semantic_search_providers__find`

Page the semantic-search provider rows that match a predicate.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `semantic_search_providers__list`

List the semantic-search provider rows: the configured vector-store backends.

| Field | Type | Required | Description |
|---|---|---|---|
| `q` | string | no | Case-insensitive substring match over the entity's searchable fields. |
| `limit` | integer | no | Page size. |
| `offset` | integer | no | Offset pagination cursor. |
| `cursor` | string | no | Cursor pagination token from the previous page. |
| `order_by` | array | no | Repeat the parameter for multi-field sort: ``? |

## `semantic_search_providers__list_semantic_search_provider_types`

List the provider-type metadata for the semantic-search provider form: one entry per kind and the fields it takes.

(no input)

## `semantic_search_providers__test_semantic_search_provider_draft`

Test a draft semantic-search provider's reachability without saving it: a live connection check that creates no schema and no files.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | _SspTestDraft | yes | - |

## `semantic_search_providers__test_semantic_search_provider_saved`

Test a saved semantic-search provider's reachability using its stored, unmasked config, creating no schema and no files.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | SemanticSearchProvider id |
