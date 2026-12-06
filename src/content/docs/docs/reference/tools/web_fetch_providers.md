---
title: "web_fetch_providers toolset reference"
description: "All 6 tools of the web_fetch_providers toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `web_fetch_providers__create`

Create a web fetch provider row: an id, a provider_type and its config.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | WebFetchProvider | yes | WebFetchProvider body |

## `web_fetch_providers__delete`

Delete a web fetch provider row by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `web_fetch_providers__find`

Find web fetch provider rows matching a predicate, one page at a time, with secrets masked.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `web_fetch_providers__get`

Read one web fetch provider row by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `web_fetch_providers__list`

List web fetch provider rows, one page at a time, with secrets masked.

| Field | Type | Required | Description |
|---|---|---|---|
| `q` | string | no | Case-insensitive substring match over the entity's searchable fields. |
| `limit` | integer | no | Page size. |
| `offset` | integer | no | Offset pagination cursor. |
| `cursor` | string | no | Cursor pagination token from the previous page. |
| `order_by` | array | no | Repeat the parameter for multi-field sort: ``? |

## `web_fetch_providers__update`

Replace a web fetch provider row in full: every field of the row, not only the ones you change.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | object | yes | WebFetchProvider body |
