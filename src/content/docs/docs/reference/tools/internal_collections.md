---
title: "internal_collections toolset reference"
description: "All 5 tools of the internal_collections toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `internal_collections__bootstrap`

Enable semantic search on the system collection and run the embedding pass over its documents, inline.

(no input)

## `internal_collections__bootstrap_status`

Read the system collection's search state in the console's polling vocabulary, with the indexed document counts.

(no input)

## `internal_collections__delete_config`

Clear the internal collections subsystem config: deactivate the subsystem, disable semantic search on the system collection and drop the four reserved collections from the backing search provider.

(no input)

## `internal_collections__get_config`

Read the internal collections subsystem's activation config.

| Field | Type | Required | Description |
|---|---|---|---|
| `allow_missing` | boolean | no | Answer 200 {"configured": false} instead of 404 when the subsystem is not configured. |

## `internal_collections__put_config`

Activate or re-configure the internal collections subsystem: the embedding provider and model that vectorise the platform's own corpus, and the search provider that backs the four reserved internal collections.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | InternalCollectionsConfigBody | yes | - |
