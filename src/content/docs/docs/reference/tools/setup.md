---
title: "setup toolset reference"
description: "All 3 tools of the setup toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `setup__get_setup_state`

Evaluate the six first-run setup predicates live and report which are complete: the LLM provider responds, a model profile is registered, the default workspace is reachable, the primer and builder agents are seeded, and the system collection exists.

(no input)

## `setup__reset_agents`

Restore the default prompt, tools and description of every seeded agent, preserving the model profile each one runs under.

(no input)

## `setup__seed_now`

Run the first-run ensure pass now: create whatever is missing (the default workspace, the seeded agents, the system collection, the built-in toolsets) and report the resulting setup state.

(no input)
