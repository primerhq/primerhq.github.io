---
title: "sso-settings REST API"
description: "All 2 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 36
---

## `GET /v1/admin/sso-settings`

Read the SSO JIT-provisioning settings

**Responses**

- `200`: `SsoSettingsOut`

## `PUT /v1/admin/sso-settings`

Update the SSO JIT-provisioning settings

**Request body**

`SsoSettingsPutBody` (application/json)

**Responses**

- `200`: `SsoSettingsOut`
- `422`: `HTTPValidationError`
