---
title: "sso_settings toolset reference"
description: "All 2 tools of the sso_settings toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `sso_settings__get_sso_settings`

Read the single sign-on just-in-time provisioning settings: whether a first SSO login creates a local account, and which role that account starts with.

(no input)

## `sso_settings__put_sso_settings`

Set the single sign-on just-in-time provisioning settings; both values are written and the stored state is returned.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | SsoSettingsPutBody | yes | - |
