---
title: "documents toolset reference"
description: "All 3 tools of the documents toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `documents__find`

Find document rows matching a predicate, one page at a time.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `documents__list`

List document rows, one page at a time.

| Field | Type | Required | Description |
|---|---|---|---|
| `q` | string | no | Case-insensitive substring match over the entity's searchable fields. |
| `limit` | integer | no | Page size. |
| `offset` | integer | no | Offset pagination cursor. |
| `cursor` | string | no | Cursor pagination token from the previous page. |
| `order_by` | array | no | Repeat the parameter for multi-field sort: ``? |

## `documents__update`

Replace a document row by id: title and meta only.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | object | yes | Document body |
