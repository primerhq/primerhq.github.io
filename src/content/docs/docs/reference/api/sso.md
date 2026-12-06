---
title: "sso REST API of Primer"
description: "All 6 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 35
---

## `GET /v1/auth/sso/identities`

List My Sso Identities

The CALLER's own linked identities - never another user's.

**Responses**

- `200`: `array`

## `DELETE /v1/auth/sso/identities/{identity_id}`

Unlink Sso Identity

Unlink one of the CALLER's own identities.  Owner-scoped by ``request.state.user.id``: an identity id that doesn't exist, or that exists but belongs to a DIFFERENT user, gets the SAME masked 404 - this endpoint must never let a caller probe for the existence of another user's identity rows.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `identity_id` | path | yes | `string` | - |

**Responses**

- `204`: (no body)
- `400`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/auth/sso/providers`

List Sso Providers

**Responses**

- `200`: `array`

## `GET /v1/auth/sso/{provider_id}/callback`

Sso Callback

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `provider_id` | path | yes | `string` | - |
| `code` | query | no | `string` | - |
| `state` | query | no | `string` | - |

**Responses**

- `200`: (no body)
- `400`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/auth/sso/{provider_id}/link`

Sso Link

Authenticated equivalent of ``/login`` - links a provider identity.  A POST that answers ``{"url": <IdP authorize URL>}`` with the state cookie set; the console follows the URL. A GET used to start the link, so a page the user merely visited could make their browser begin one (GS-39).  ``require_user`` runs at include-router time (see ``_app_routes.py``), so by the time this handler executes ``request.state.user`` is always a non-restricted, authenticated :class:`User` - reading it here is just a typed accessor, not a defensive re-check. The user id is stamped into the SIGNED state, never trusted from the URL/query.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `provider_id` | path | yes | `string` | - |
| `return_to` | query | no | `string` | - |

**Responses**

- `200`: (no body)
- `400`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `GET /v1/auth/sso/{provider_id}/login`

Sso Login

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `provider_id` | path | yes | `string` | - |
| `return_to` | query | no | `string` | - |

**Responses**

- `200`: (no body)
- `400`: `ProblemDetails`
- `422`: `HTTPValidationError`
