---
title: "web_search toolset reference"
description: "All 4 tools of the web_search toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `web_search__get_active_config`

Read the deployment's active web search config: one provider (single mode) or an ordered list tried in turn (aggregated mode).

(no input)

## `web_search__list_provider_types`

List the web search provider types a config can name, with the fields each one takes.

(no input)

## `web_search__put_active_config`

Replace the deployment's active web search config: one provider (single mode) or an ordered list tried in turn (aggregated mode).

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | _ActiveConfigPutBody | yes | - |

## `web_search__test_provider`

Probe a draft web search provider config with a one-shot search of a fixed query, without storing anything.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | _ProviderDraft | yes | - |
