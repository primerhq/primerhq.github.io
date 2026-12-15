---
title: "collections toolset reference"
description: "All 8 tools of the collections toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `collections__collection_tree`

List the document tree under a parent path in a collection.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection` | string | yes | Collection id. |
| `parent` | string | no | Parent path; '' = root. |
| `depth` | integer | no | - |

## `collections__collections_list`

List every collection the caller can see, with the best search rung each offers right now.

(no input)

## `collections__create_document`

Create a document under a parent path with a body, in one call.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection` | string | yes | Collection id. |
| `parent` | string | no | Parent path; '' = root. |
| `slug` | string | yes | Segment name [a-z0-9-]. |
| `title` | string | no | - |
| `body` | string | yes | Document body. |

## `collections__delete_document`

Delete a document at its path, optionally with its whole subtree.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection` | string | yes | Collection id. |
| `path` | string | yes | Slug path of the document. |
| `recursive` | boolean | no | - |

## `collections__move_document`

Move a document and its whole subtree to a new parent and/or slug.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection` | string | yes | Collection id. |
| `path` | string | yes | Slug path of the document. |
| `new_parent` | string | no | - |
| `new_slug` | string | no | - |

## `collections__read_document`

Read one document's body at its slug path and list its children.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection` | string | yes | Collection id. |
| `path` | string | yes | Slug path of the document. |

## `collections__search`

Search a collection's document bodies.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection` | string | yes | Collection id. |
| `query` | string | yes | What to find. |
| `mode` | one of `auto`, `semantic`, `fulltext`, `literal`, `regex` | no | - |
| `path_prefix` | string | no | - |
| `limit` | integer | no | - |

## `collections__update_document`

Replace a document's body and/or title in place, at its path.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection` | string | yes | Collection id. |
| `path` | string | yes | Slug path of the document. |
| `body` | string | no | - |
| `title` | string | no | - |
