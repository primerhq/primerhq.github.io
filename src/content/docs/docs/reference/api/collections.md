---
title: "collections REST API of Primer"
description: "All 26 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 11
---

## `GET /v1/collections`

List Collection

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `q` | query | no | `string` | Case-insensitive substring match over the entity's searchable fields. Ignored when the entity declares no searchable fields. |
| `limit` | query | no | `integer` | Page size. |
| `offset` | query | no | `integer` | Offset pagination cursor. Mutually exclusive with `cursor`. |
| `cursor` | query | no | `string` | Cursor pagination token from the previous page. |
| `order_by` | query | no | `array` | Repeat the parameter for multi-field sort: ``?order_by=name:asc&order_by=id:desc``. Bare ``?order_by=name`` defaults to ascending. |

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/collections`

Create Collection

**Request body**

`Collection` (application/json)

**Responses**

- `201`: `Collection`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
- `403`: `ProblemDetails`

## `POST /v1/collections/find`

Find Collection with predicate

**Request body**

`FindRequest` (application/json)

**Responses**

- `200`: `OffsetPageResponse[Any] \| CursorPageResponse[Any]`
- `400`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `DELETE /v1/collections/{collection_id}/docs`

Delete a document, optionally with its subtree

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |
| `path` | query | yes | `string` | Slug path of the document |
| `recursive` | query | no | `boolean` | - |

**Responses**

- `204`: (no body)
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/collections/{collection_id}/docs`

Read one document by slug path, or list the tree under a parent

Read a node (body + children) or walk the tree under a parent.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |
| `path` | query | no | `string` | Read the single document at this slug path. |
| `parent` | query | no | `string` | List the tree under this parent path ('' = root). |
| `depth` | query | no | `integer` | - |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PATCH /v1/collections/{collection_id}/docs`

Update a document's body and/or title

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |
| `path` | query | yes | `string` | Slug path of the document |

**Request body**

`_DocPatchBody` (application/json)

**Responses**

- `200`: `object`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/collections/{collection_id}/docs`

Create a document node under a parent

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |

**Request body**

`_DocCreateBody` (application/json)

**Responses**

- `201`: `object`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/collections/{collection_id}/docs/move`

Move a document (and its subtree) to a new parent and/or slug

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |

**Request body**

`_DocMoveBody` (application/json)

**Responses**

- `200`: `object`
- `400`: `ProblemDetails`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `DELETE /v1/collections/{collection_id}/documents`

Delete a document by path

Delete the entity + body at ``(collection_id, path)`` atomically.  Raises 404 (via NotFoundError) when no document lives at that path.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |
| `path` | query | yes | `string` | Path to delete within the collection |

**Responses**

- `204`: (no body)
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/collections/{collection_id}/documents`

Read one document by path, or list documents under a prefix

Path-addressed read + list, reconciled onto one GET.  * ``?path=<p>`` set -> return the single document at that path as   ``{"document": {...}, "content": "..."}`` (404 if missing). With   ``offset``/``limit``/``pattern`` the content is the line window (and   only its matching lines, when a pattern is set) and the answer adds   ``total_lines``, ``start_line``, ``end_line``, ``truncated`` and,   with a pattern, ``matches``; with none set it is the whole body, as   before. * no ``path`` -> list entries under the optional ``?prefix=`` as   ``{"documents": [{path, document_id, size}, ...], "next_after_path":   <cursor or null>}``, NO bodies, in path order. One page holds at most   1000 entries (``limit`` outside 1..1000 is a 400); ``next_after_path``   is the page's last path, null on the last page, and is passed back as   ``?after_path=`` for the next page, so a caller never silently loses   rows. The listing is sourced from the content store, which is   authoritative for ``(collection_id, path)`` resolution.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |
| `path` | query | no | `string` | When set, return the single document at this path (body + metadata), or 404. The ?path= query form avoids slash-in-path segment routing issues, matching the workspace files/read convention. |
| `prefix` | query | no | `string` | Optional path prefix to scope the listing. Ignored when ``path`` is set. |
| `limit` | query | no | `integer` | Page size for the listing: at most this many entries, 1 to 1000. Omit for the default page (1000). For the ?path= read it is the line window's max lines; omit for no cap. |
| `offset` | query | no | `integer` | For the ?path= read: the first line to return, 0-indexed (the workspace__read offset). Ignored for the listing. |
| `pattern` | query | no | `string` | For the ?path= read: only the window's lines that match this regular expression are returned. Ignored for the listing. |
| `after_path` | query | no | `string` | Page cursor for the listing: the ``next_after_path`` of the previous page (its last entry). Omit for the first page. Ignored when ``path`` is set. |

**Responses**

- `200`: `object`
- `400`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/collections/{collection_id}/documents`

Create or replace a document at a path

Upsert the document at ``(collection_id, path)``.  Writes the entity + body atomically, then (search on in P1) re-indexes the body via the service's indexer after the write commits. Returns the stored document metadata.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |
| `path` | query | yes | `string` | Path to create/replace within the collection |

**Request body**

`_DocumentUpsertBody` (application/json)

**Responses**

- `200`: `object`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `413`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/collections/{collection_id}/documents/move`

Move a document from one path to another

Move ``from`` -> ``to`` within the collection.  404 (NotFoundError) when ``from`` does not exist; 409 (ConflictError) when ``to`` is already occupied.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |

**Request body**

`_DocumentMoveBody` (application/json)

**Responses**

- `204`: (no body)
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/collections/{collection_id}/grep`

Regex line search across the collection's document bodies

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |
| `q` | query | yes | `string` | Regex pattern |
| `path_prefix` | query | no | `string` | - |
| `max_results` | query | no | `integer` | - |

**Responses**

- `200`: `object`
- `400`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/collections/{collection_id}/import`

Import a zip archive's directory structure into the tree

Map an archive's directories onto the document tree.  Directory segments and filenames are slugified, extensions dropped; binary or non-UTF-8 entries are reported rather than failing the whole import. ``conflict`` selects what happens at an existing path.  The archive is written without per-file embedding: one batched index pass over the collection (the same pass turning search on runs) runs after the writes, so search picks the import up from that pass rather than from one embedder call per entry inside this request.  Size caps answer 413 (FS-04): an upload over ``MAX_ARCHIVE_BYTES`` (32 MiB), an archive listing more than ``MAX_ENTRIES`` entries, or one inflating past ``MAX_UNCOMPRESSED_BYTES``; nothing is written then.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |
| `parent` | query | no | `string` | Parent path to import under |
| `conflict` | query | no | one of `fail`, `skip`, `overwrite` | - |

**Request body**

`Body_import_collection_zip_v1_collections__collection_id__import_post` (multipart/form-data)

**Responses**

- `200`: `object`
- `400`: `ProblemDetails`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `413`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/collections/{collection_id}/indexed_documents`

List entries indexed in a collection's vector store

Enumerate everything the vector store has for this collection.  Internal (``system=True``) collections store their content directly in the vector index - no ``Document`` rows back them - so the regular ``GET /collections/{id}/documents`` endpoint always returns empty for them. This endpoint surfaces the actual indexed entries by calling the vector store's ``search_by_meta({})`` primitive (which matches every record), then slicing client-side for the requested ``offset`` / ``limit`` window.  Works for user-owned collections too; just returns whatever has been ingested into the vector store regardless of whether Document rows also exist in storage.  When ``document_id`` is supplied, the result is filtered to that single document's chunks before the offset/limit window is applied, so the UI can show "all chunks of this document".  Pagination today is in-process (the vector-store ABC has no native offset/limit). The records list is sorted deterministically by ``(document_id, chunk_id)`` so a slice is stable across calls.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |
| `limit` | query | no | `integer` | - |
| `offset` | query | no | `integer` | - |
| `document_id` | query | no | `string` | When set, return only the chunks belonging to this document id. Used by the 'view chunks of a document' UI. |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `502`: `ProblemDetails`
- `503`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/collections/{collection_id}/push`

Push a writable git collection's pending documents back to its source

Commit the pending documents of a writable collection and push them (spec 3.4). A read-only collection is refused 403 (the git read-only answer); a non-fast-forward push is a 409 conflict that asks for a sync first; both are RFC 7807 problems.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |

**Request body**

`_PushBody` (application/json)

**Responses**

- `200`: `object`
- `400`: `ProblemDetails`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `DELETE /v1/collections/{collection_id}/search`

Disable semantic search and drop the collection's vectors

Always succeeds: a missing provider or namespace still disables.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |

**Responses**

- `204`: (no body)
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/collections/{collection_id}/search`

Report search state and indexing progress

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/collections/{collection_id}/search`

Semantic search within a collection's documents

Vectorise ``body.query`` with the collection's embedder and run a similarity search against the collection's vector store (both resolved from ``Collection.search``), scoped to this collection. Returns ``{"hits": [{document_id, chunk_id, score, text, path, meta}, ...]}``.  The collection must have semantic search enabled: without a search block this answers 409. An enabled collection with nothing indexed yet returns an empty hits list. The embedder is the one declared on ``Collection.search.embedder``, the same one the ingest pipeline used when storing chunks, so query and index vectors live in the same embedding space.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |

**Request body**

`_CollectionSearchBody` (application/json)

**Responses**

- `200`: `object`
- `404`: `ProblemDetails`
- `422`: `ProblemDetails`
- `502`: `ProblemDetails`
- `503`: `ProblemDetails`

## `PUT /v1/collections/{collection_id}/search`

Enable semantic search and backfill the collection

Turn semantic search on and index what is already there.  The backfill runs inline: collections are text-only and bounded, so a caller learns the outcome from this response rather than polling. A failure leaves the partial index intact and the state in ``error``; re-issuing the same PUT retries.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |

**Request body**

`_SearchEnableBody` (application/json)

**Responses**

- `200`: `object`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`

## `POST /v1/collections/{collection_id}/sync`

Sync a git-backed collection from its source now (Fetch now)

Run one sync inline (spec 3.2) and return the sync report plus the updated collection (its ``source.state``). Manual and scheduled syncs of one collection share one in-process lock; a second sync while one runs answers 409.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `collection_id` | path | yes | `string` | Collection id |

**Responses**

- `200`: `object`
- `400`: `ProblemDetails`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `DELETE /v1/collections/{entity_id}`

Delete Collection

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `204`: (no body)
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `403`: `ProblemDetails`
- `409`: `ProblemDetails`
- `502`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/collections/{entity_id}`

Get Collection by id

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `Collection`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/collections/{entity_id}`

Replace Collection

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`object` (application/json)

**Responses**

- `200`: `Collection`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
- `403`: `ProblemDetails`

## `GET /v1/collections/{entity_id}/access`

Who Collection is shared with

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Responses**

- `200`: `AccessView`
- `404`: `ProblemDetails`
- `500`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `PUT /v1/collections/{entity_id}/access`

Change who Collection is shared with (owners only)

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `entity_id` | path | yes | `string` | Entity id. |

**Request body**

`AccessUpdate` (application/json)

**Responses**

- `200`: `AccessView`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
