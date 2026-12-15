---
title: "collections_api toolset reference"
description: "All 10 tools of the collections_api toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `collections_api__delete_collection_document`

Delete one document at its path within a collection.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection_id` | string | yes | Collection id |
| `path` | string | yes | Path to delete within the collection |

## `collections_api__disable_collection_search`

Turn semantic search off on a collection and drop its vectors.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection_id` | string | yes | Collection id |

## `collections_api__enable_collection_search`

Turn semantic search on on a collection and backfill its existing documents, inline.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection_id` | string | yes | Collection id |
| `body` | _SearchEnableBody | yes | - |

## `collections_api__find`

Find collection rows matching a predicate, one page at a time.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `collections_api__get_access`

Who a collection is shared with.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `collections_api__get_collection_search_status`

Report a collection's search state and indexing progress.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection_id` | string | yes | Collection id |

## `collections_api__grep_docs`

Regex line search across a collection's document bodies.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection_id` | string | yes | Collection id |
| `q` | string | yes | Regex pattern |
| `path_prefix` | string | no | - |
| `max_results` | integer | no | - |

## `collections_api__import_collection_zip`

Import a zip archive's directory structure into a collection's tree.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection_id` | string | yes | Collection id |
| `parent` | string | no | Parent path to import under |
| `conflict` | one of `fail`, `skip`, `overwrite` | no | - |
| `body` | Body_import_collection_zip_v1_collections__collection_id__import_post | yes | - |

## `collections_api__list_indexed_documents`

List the entries a collection's vector store has indexed, page by page.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection_id` | string | yes | Collection id |
| `limit` | integer | no | - |
| `offset` | integer | no | - |
| `document_id` | string | no | When set, return only the chunks belonging to this document id. |

## `collections_api__put_access`

Change who a collection is shared with (owners only).

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | AccessUpdate | yes | - |
