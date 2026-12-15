---
title: "auth toolset reference"
description: "All 10 tools of the auth toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `auth__acknowledge_welcome`

Remember that the signed-in user has seen the welcome for their current role, so it is not shown again.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | WelcomeRoleBody | yes | - |

## `auth__auth_status`

Report how the current request is signed in and the deployment's boot state: whether any user exists, who is signed in, the welcome state, and whether first-run setup is complete.

(no input)

## `auth__create_api_token`

Mint a new API token for the signed-in user and return its plaintext value exactly once; the plaintext is never shown again.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | ApiTokenCreateBody | yes | - |

## `auth__list_api_tokens`

List the API tokens the signed-in user owns, without their values.

(no input)

## `auth__list_my_sso_identities`

List the single sign-on identities linked to the signed-in user's own account.

(no input)

## `auth__list_sso_providers`

List the single sign-on providers this deployment has enabled, with their id and display name.

(no input)

## `auth__rename_api_token`

Rename one of the signed-in user's own API tokens; the token itself is unchanged.

| Field | Type | Required | Description |
|---|---|---|---|
| `token_id` | string | yes | - |
| `body` | ApiTokenRenameBody | yes | - |

## `auth__reopen_welcome`

Show the signed-in user's welcome and its suggested prompts again by clearing that role's acknowledgement.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | WelcomeRoleBody | yes | - |

## `auth__revoke_api_token`

Revoke one of the signed-in user's own API tokens; the call is idempotent.

| Field | Type | Required | Description |
|---|---|---|---|
| `token_id` | string | yes | - |

## `auth__unlink_sso_identity`

Unlink one single sign-on identity from the signed-in user's own account; every session that identity opened ends, except the current one when it was signed in through that very provider.

| Field | Type | Required | Description |
|---|---|---|---|
| `identity_id` | string | yes | - |
