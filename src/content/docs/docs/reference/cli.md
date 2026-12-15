---
title: "Command line reference: the primer CLI"
description: "Every primer command and option, with its flags and defaults, generated from the CLI of the pinned release, so the page and the shell never drift apart."
---

Every command of the `primer` CLI, generated from the pinned release.

## `primer api`

Serve the HTTP API (and an in-process worker by default).

| Flag | Required | Default | Description |
|---|---|---|---|
| `--config`, `-c` | no | `none` | Path to a YAML config file. When omitted, ~/.primer/config.yaml is auto-loaded if it exists; otherwise built-in defaults apply (embedded SQLite at ~/.primer/db/data.sqlite). |
| `--no-worker` | no | `false` | Serve the API only; do NOT start the in-process worker pool. Default is api+worker (single-process) - pass this when the worker is running in a separate `primer worker` process. |

## `primer worker`

Run the worker pool (with a minimal health/workers HTTP surface).

| Flag | Required | Default | Description |
|---|---|---|---|
| `--config`, `-c` | no | `none` | Path to a YAML config file. When omitted, ~/.primer/config.yaml is auto-loaded if it exists; otherwise built-in defaults apply. |

## `primer init`

Run first-time bootstrap. Idempotent; `--force` re-runs even if completed.

| Flag | Required | Default | Description |
|---|---|---|---|
| `--config`, `-c` | no | `none` | Path to a YAML config file. When omitted, ~/.primer/config.yaml is auto-loaded if it exists; otherwise built-in defaults apply. |
| `--force` | no | `false` | Re-run bootstrap even if it has already completed. Skips rows that already exist (idempotent), but ignores the completion marker so partially-failed runs can be retried. |
