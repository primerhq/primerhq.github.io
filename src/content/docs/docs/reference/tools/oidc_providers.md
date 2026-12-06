---
title: "oidc_providers toolset reference"
description: "All 6 tools of the oidc_providers toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `oidc_providers__create`

Create a single sign-on (OIDC) provider: its discovery URL, client id and optional secret, with its scopes and enabled state.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | OidcProvider | yes | OidcProvider body |

## `oidc_providers__delete`

Delete a single sign-on provider; it can no longer be used to sign in, and identities linked through it are shown by the provider's id.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `oidc_providers__find`

Query the single sign-on providers with a predicate and page, and order the result.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `oidc_providers__get`

Read one single sign-on provider by its id; the client secret comes back masked.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |

## `oidc_providers__list`

List the single sign-on providers, page by page.

| Field | Type | Required | Description |
|---|---|---|---|
| `q` | string | no | Case-insensitive substring match over the entity's searchable fields. |
| `limit` | integer | no | Page size. |
| `offset` | integer | no | Offset pagination cursor. |
| `cursor` | string | no | Cursor pagination token from the previous page. |
| `order_by` | array | no | Repeat the parameter for multi-field sort: ``? |

## `oidc_providers__update`

Replace a single sign-on provider's settings in full: name, discovery URL, client id, secret, scopes and enabled state.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity_id` | string | yes | Entity id. |
| `body` | object | yes | OidcProvider body |
