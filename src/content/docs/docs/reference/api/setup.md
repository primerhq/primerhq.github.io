---
title: "setup REST API of Primer"
description: "All 4 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 33
---

## `POST /v1/setup/reset_agents`

Restore the default definitions of the seeded agents

Re-apply the DEFAULT prompt, grants, description and soft compaction of every seeded agent. The roster is ``SEEDED_AGENT_FACTORIES``, the one mapping the seed and migrations 11, 15, 30, 34, 38 and 40 iterate too. Explicitly overwrites exactly those rows and nothing else. The model profile each row runs under is PRESERVED: repointing the primer agent at a better model is a configuration choice, not a drift. The soft compaction setting is restored the same way migration 40 gates it: only when the row's effective hard trigger is above the shipped 0.8 threshold, else the stored value stays (one INFO line names the agent and both values).

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`
- `503`: `ProblemDetails`

## `POST /v1/setup/reset_prime_instructions`

Rewrite prime's agents.md with the shipped version

Overwrite ``agents.md`` in the default workspace (prime) with the instructions the platform ships. The explicit reset of pivot P2 (design 5.1): a boot only ever writes the file when it is absent, so this is the one way back to the shipped text after an edit. Only ``agents.md`` is written; an ``AGENTS.md`` beside it is left in place, and is not read while ``agents.md`` exists (``shadows`` names it). Admin only, like every setup route. The tool twin is ``system__reset_prime_instructions``.

**Responses**

- `200`: `PrimeInstructionsReset`
- `400`: `ProblemDetails`
- `404`: `ProblemDetails`
- `409`: `ProblemDetails`
- `500`: `ProblemDetails`
- `503`: `ProblemDetails`

## `POST /v1/setup/seed`

Ensure the seeded defaults now

Idempotently ensure the seeded world, then report setup state.

**Responses**

- `200`: `object`
- `500`: `ProblemDetails`

## `GET /v1/setup/state`

Live-evaluate all six setup predicates

The Setup page's six-predicate table and the first-boot wizard's gate both read this - not GET /auth/status, which stays presence-only for its hot, unauthenticated-probe role.

**Responses**

- `200`: `SetupStateResponse`
- `500`: `ProblemDetails`
