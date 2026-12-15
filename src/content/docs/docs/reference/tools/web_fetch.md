---
title: "web_fetch toolset reference"
description: "All 4 tools of the web_fetch toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `web_fetch__get_active_config`

Read the deployment's active web fetch config: one fetcher (single mode) or an ordered list tried in turn (aggregated mode).

(no input)

## `web_fetch__list_provider_types`

List the web fetch provider types a config can name, with the fields each one takes.

(no input)

## `web_fetch__put_active_config`

Replace the deployment's active web fetch config: one fetcher (single mode) or an ordered list tried in turn (aggregated mode).

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | _ActiveConfigPutBody | yes | - |

## `web_fetch__test_provider`

Probe a draft web fetch provider config with a one-shot fetch of a fixed page, without storing anything.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | _ProviderDraft | yes | - |
