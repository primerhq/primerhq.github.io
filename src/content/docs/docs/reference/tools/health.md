---
title: "health toolset reference"
description: "All 2 tools of the health toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `health__health`

Report whether this API process is alive and serving, with its scheduler and worker-pool state; it reads in-process state only, so it answers even when the database is down.

(no input)

## `health__ready`

Check that the database answers a real round-trip, with the measured latency in milliseconds.

(no input)
