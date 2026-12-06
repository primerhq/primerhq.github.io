---
title: "web_search_providers toolset reference"
description: "All 6 tools of the web_search_providers toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `web_search_providers__create`

Create a web search provider row: an id, a provider_type and its config.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | WebSearchProvider | yes | WebSearchProvider body |

## `web_search_providers__delete`

Delete a web search provider row by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `web_search_providers__find`

Find web search provider rows matching a predicate, one page at a time, with secrets masked.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `web_search_providers__get`

Read one web search provider row by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `web_search_providers__list`

List web search provider rows, one page at a time, with secrets masked.

| Field | Type | Required | Description |
|---|---|---|---|
| `q` | string | no | Case-insensitive substring match over the entity's searchable fields. |
| `limit` | integer | no | Page size. |
| `offset` | integer | no | Offset pagination cursor. |
| `cursor` | string | no | Cursor pagination token from the previous page. |
| `order_by` | array | no | Repeat the parameter for multi-field sort: ``? |

## `web_search_providers__update`

Replace a web search provider row in full: every field of the row, not only the ones you change.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | object | yes | WebSearchProvider body |
