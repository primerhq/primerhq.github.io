---
title: "artifact_storage_providers toolset reference"
description: "All 5 tools of the artifact_storage_providers toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `artifact_storage_providers__find`

Page the artifact-storage provider rows that match a predicate.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | FindRequest | yes | - |

## `artifact_storage_providers__list_artifact_storage_types`

List the provider-type metadata for the artifact-storage form: one entry per kind and the fields it takes.

(no input)

## `artifact_storage_providers__put_active_artifact_storage_config`

Select the artifact-storage provider that new artifacts are written to, probing the store first.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | _ActiveArtifactStoragePutBody | yes | - |

## `artifact_storage_providers__test_artifact_storage_draft`

Test a draft artifact-storage provider with a live round trip before it is saved, preparing a new filesystem root the way a save would.

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | _ArtifactStorageDraft | yes | - |

## `artifact_storage_providers__test_saved_artifact_storage_provider`

Test a saved artifact-storage provider with a live round trip, using its stored, unmasked config.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider_id` | string | yes | - |
