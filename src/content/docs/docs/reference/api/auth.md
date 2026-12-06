---
title: "auth REST API of Primer"
description: "All 18 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 6
---

## `POST /v1/auth/change-password`

Change Password

Change the authenticated user's password.  Verifies ``current_password`` against the stored hash, rehashes ``new_password``, and clears ``must_change_password`` so the forced- rotation gate stops firing. A wrong current password (or an SSO-only account whose ``password_hash`` is ``None``, via the verify_password guard) is rejected with 401 ``invalid_credentials``.  A successful change ends every session of the account (SEC-05): the session epoch is incremented, so cookies minted before the change, including any stolen copy, stop working, and the caller is handed a fresh cookie of the new epoch so it stays signed in.

**Request body**

`ChangePasswordArgs` (application/json)

**Responses**

- `200`: `AuthOk`
- `422`: `HTTPValidationError`

## `POST /v1/auth/login`

Login

Verify password, set session cookie.  Throttled per (username, client address) with an exponential backoff (``primer.auth.throttle``): an attempt made during the backoff is refused with 429 and a ``Retry-After`` header before the account is looked up, so the refusal is the same for a real and an invented username, and a correct password is refused too. The attempt is counted when it starts, because the password check below is slow and awaited.

**Request body**

`LoginBody` (application/json)

**Responses**

- `200`: `AuthOk`
- `400`: `ProblemDetails`
- `401`: `ProblemDetails`
- `429`: `ProblemDetails`
- `503`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/auth/logout`

Logout

Clear this browser's session cookie. Idempotent.  Ends only the caller's own session (SEC-05, declared rule): the user's other sessions, and any copy of this cookie taken before, stay valid until they expire. ``POST /v1/auth/logout-all`` ends all of them.

**Responses**

- `204`: (no body)

## `POST /v1/auth/logout-all`

Logout All

Sign out everywhere: end every session cookie of the caller's account.  Increments ``User.session_epoch``, so every cookie minted before (this one, other browsers', any stolen copy) is rejected from the next request on, and clears this browser's cookie. API tokens are not sessions and are unaffected; revoke them separately.

**Responses**

- `204`: (no body)
- `401`: `ProblemDetails`

## `POST /v1/auth/register`

Register

First-boot operator account creation. Returns 409 if a user already exists (single-user v1).

**Request body**

`RegisterBody` (application/json)

**Responses**

- `200`: `AuthOk`
- `400`: `ProblemDetails`
- `409`: `ProblemDetails`
- `503`: `ProblemDetails`
- `422`: `HTTPValidationError`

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

## `GET /v1/auth/status`

Auth Status

Probe used by the UI to pick register / login / main flow.

**Responses**

- `200`: `AuthStatus`

## `GET /v1/auth/tokens`

List the caller's API tokens (plaintext omitted).

**Responses**

- `200`: `ApiTokenListResponse`

## `POST /v1/auth/tokens`

Create an API token. Plaintext returned ONCE.

**Request body**

`ApiTokenCreateBody` (application/json)

**Responses**

- `201`: `ApiTokenCreatedResponse`
- `422`: `HTTPValidationError`

## `DELETE /v1/auth/tokens/{token_id}`

Revoke an API token. Idempotent.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `token_id` | path | yes | `string` | - |

**Responses**

- `204`: (no body)
- `422`: `HTTPValidationError`

## `PUT /v1/auth/tokens/{token_id}`

Rename an API token.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `token_id` | path | yes | `string` | - |

**Request body**

`ApiTokenRenameBody` (application/json)

**Responses**

- `200`: `ApiTokenSummary`
- `422`: `HTTPValidationError`

## `POST /v1/auth/welcome/acknowledge`

Acknowledge Welcome

Acknowledge the authenticated person's current welcome without ending any sign-in session.

**Request body**

`WelcomeRoleBody` (application/json)

**Responses**

- `200`: `WelcomeState`
- `400`: `ProblemDetails`
- `401`: `ProblemDetails`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `HTTPValidationError`

## `POST /v1/auth/welcome/reopen`

Reopen Welcome

Reopen only the authenticated person's current role variant.

**Request body**

`WelcomeRoleBody` (application/json)

**Responses**

- `200`: `WelcomeState`
- `400`: `ProblemDetails`
- `401`: `ProblemDetails`
- `403`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `422`: `HTTPValidationError`
