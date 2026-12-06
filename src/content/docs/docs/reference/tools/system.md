---
title: "system toolset reference"
description: "All 141 tools of the system toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `system__ask_user`

Ask the human operator a question and pause this turn until they reply; an optional JSON Schema shapes the reply.

| Field | Type | Required | Description |
|---|---|---|---|
| `prompt` | string | yes | Question or instruction shown to the operator. |
| `choices` | array | no | Optional 1..20 multiple-choice options (unique labels). |
| `multiple` | boolean | no | With ``choices``: whether the operator may pick any number of options (default false: exactly one answer). |
| `allow_other` | boolean | no | With ``choices``: whether to add a write-your-own option beside the listed choices (default true). |
| `response_schema` | object | no | Optional JSON Schema the operator's response must satisfy. |
| `timeout_seconds` | number | no | Optional per-call timeout. |
| `files` | array | no | Optional workspace-relative file paths to attach to the prompt. |

## `system__call_tool`

Meta-dispatch: invoke any tool from any toolset by its scoped id.

| Field | Type | Required | Description |
|---|---|---|---|
| `tool` | string | yes | The scoped_id the tool to run is listed under: '<toolset_id>__<tool>' as describe_tool and list_toolset_tools give it, for example 'misc__get_datetime'. |
| `arguments` | object | no | Argument object for the call. |

## `system__check_huggingface_models`

Check that Hugging Face Hub models exist and that a token can pull them.

| Field | Type | Required | Description |
|---|---|---|---|
| `models` | array | yes | Model names to look up on the Hub, as `namespace/name` (or a bare `name`), 1 to 50. |
| `token` | string | no | Hugging Face token to check with. |

## `system__clear_reply_binding`

Clear the standing workspace reply binding so that session traffic is no longer forwarded to any channel.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | Id of the Workspace to update. |

## `system__create_agent`

Create a new Agent from a full entity body; the stored row is returned.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | Agent | yes | - |

## `system__create_artifact_storage_provider`

Create an artifact-storage provider row (db, filesystem or s3) from the full entity body.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | ArtifactStorageProvider | yes | - |

## `system__create_channel`

Create a Channel row (one room or chat of a messaging platform) from the full ``entity`` body.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | Channel | yes | - |

## `system__create_channel_binding`

Create an inbound channel binding (a matcher to action subscription) on a channel trigger.

| Field | Type | Required | Description |
|---|---|---|---|
| `trigger_id` | string | yes | Id of the channel trigger to bind to. |
| `event_matcher` | EventMatcher | no | Predicate gating which channel events fire this binding (AND of present fields). |
| `config` | AgentFreshSubConfig \| GraphFreshSubConfig \| ParkedSessionSubConfig \| SessionAppendSubConfig | yes | Action discriminated union: agent_fresh_session / graph_fresh_session / session_append. |
| `reply_target` | one of `source_thread`, `source_room`, `none` \| ExplicitReplyTarget | no | Where the session the binding starts or feeds posts its questions, approval requests, updates and answers: source_thread (the message's thread, else its room), source_room (its room; a new thread per session on Slack and Discord), none (nothing is posted) or {channel_id, anchor, quiet} (that channel and thread; Telegram ignores the anchor). |
| `payload_template` | string | no | - |
| `parallelism` | one of `skip`, `queue` | no | - |
| `description` | string | no | - |
| `enabled` | boolean | no | - |

## `system__create_channel_provider`

Create a ChannelProvider row (one messaging platform's credential set) from the full ``entity`` body.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | ChannelProvider | yes | - |

## `system__create_collection`

Create a new collection row from the full ``entity`` body; the server assigns the id when the body omits it.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | Collection | yes | - |

## `system__create_cross_encoder_provider`

Create a cross-encoder reranker row from the full entity body.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | CrossEncoderProvider | yes | - |

## `system__create_document`

Create an empty document at ``parent_id``/``slug`` in a collection and return it; the service assigns the id.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | Document | yes | - |

## `system__create_embedding_provider`

Create an embedding provider row from the full entity body.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | EmbeddingProvider | yes | - |

## `system__create_graph`

Create a new Graph from a full entity body; the stored row is returned.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | Graph | yes | - |

## `system__create_graph_thread`

Create a graph run row (GraphThread) for a graph; the stored row is returned.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | GraphThread | yes | - |

## `system__create_llm_provider`

Create an LLM provider row from the full entity body: the backend kind, its connection config and the rate limits.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | LLMProvider | yes | - |

## `system__create_model_profile`

Create a model profile row: a single (provider, model) pair with its context length and API-level tunables, or an ordered aggregation of two or more stored single profiles for failover.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | ModelProfile | yes | - |

## `system__create_secret`

Create a new secret from the full ``entity`` body; the plaintext ``value`` is sealed by the platform before storage, so no read of any kind returns it.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | Secret | yes | - |

## `system__create_semantic_search_provider`

Create a semantic-search provider row (pgvector, pgvectorscale or lance) from the full entity body.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | SemanticSearchProvider | yes | - |

## `system__create_tool_approval_policy`

Create a new ToolApprovalPolicy from the full ``entity`` body; the ``id`` must be unique.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | ToolApprovalPolicy | yes | - |

## `system__create_toolset`

Create a new Toolset from the full ``entity`` body; the ``id`` must be unique.

| Field | Type | Required | Description |
|---|---|---|---|
| `entity` | Toolset | yes | - |

## `system__delete_agent`

Delete an Agent by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__delete_artifact_storage_provider`

Delete a stored artifact-storage provider row by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__delete_channel`

Delete a Channel row by ``id``; returns ``{deleted, id}``.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__delete_channel_binding`

Delete one inbound channel binding from a channel trigger.

| Field | Type | Required | Description |
|---|---|---|---|
| `trigger_id` | string | yes | Id of the channel trigger. |
| `subscription_id` | string | yes | Id of the binding (Subscription) to delete. |

## `system__delete_channel_provider`

Delete a ChannelProvider row by ``id``; returns ``{deleted, id}``.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__delete_collection`

Delete a collection and everything it owns; returns ``{deleted, id}``.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__delete_cross_encoder_provider`

Delete a stored cross-encoder provider row by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__delete_document`

Delete a document by ``id``: its entity, its body and its search index entries; returns ``{deleted, id}``.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__delete_embedding_provider`

Delete a stored embedding provider row by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__delete_graph`

Delete a Graph by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__delete_graph_thread`

Delete a graph run (GraphThread) by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__delete_llm_provider`

Delete a stored LLM provider row by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__delete_model_profile`

Delete a stored model profile row by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__delete_secret`

Delete a secret row by its ``id``.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__delete_semantic_search_provider`

Delete a stored semantic-search provider row by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__delete_tool_approval_policy`

Delete a ToolApprovalPolicy by ``id``; returns ``{deleted, id}``.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__delete_toolset`

Delete a Toolset by ``id``; returns ``{deleted, id}``.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__describe_tool`

Describe one tool: the full document you need to call it.

| Field | Type | Required | Description |
|---|---|---|---|
| `toolset_id` | string | yes | Id of the toolset the tool is in. |
| `tool_name` | string | yes | The tool's wire id inside its toolset, as ``list_toolset_tools`` shows it (``create_agent``, not ``crud__create_agent``). |

## `system__fetch_cross_encoder_provider_models`

List the model names registered on a stored cross-encoder provider, from its row.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider_id` | string | yes | Id of the provider row to query. |

## `system__fetch_embedding_provider_models`

List the model names registered on a stored embedding provider, from its row.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider_id` | string | yes | Id of the provider row to query. |

## `system__fetch_llm_provider_models`

Fetch the live model list a stored LLM provider offers: it probes the upstream with the stored, unmasked config.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider_id` | string | yes | Id of the provider row to query. |

## `system__find_agents`

Find the Agent rows matching a predicate tree, as a page the caller can read.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `predicate` | object | no | Predicate tree (see :class:`primer. |

## `system__find_artifact_storage_providers`

Find artifact-storage provider rows matching a predicate tree; same paging as list_artifact_storage_providers.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `predicate` | object | no | Predicate tree (see :class:`primer. |

## `system__find_channel_providers`

Find ChannelProvider rows matching a predicate tree; same pagination as ``list_channel_providers``.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `predicate` | object | no | Predicate tree (see :class:`primer. |

## `system__find_channels`

Find Channel rows matching a predicate tree; same pagination as ``list_channels``.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `predicate` | object | no | Predicate tree (see :class:`primer. |

## `system__find_collection_documents_by_meta`

Find a collection's documents by exact metadata equality.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `collection_id` | string | yes | Collection id. |
| `meta_filter` | object | no | Key/value pairs to match against ``Document. |

## `system__find_collections`

Find collection rows matching a predicate tree; same pagination as list_collections.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `predicate` | object | no | Predicate tree (see :class:`primer. |

## `system__find_cross_encoder_providers`

Find cross-encoder provider rows matching a predicate tree; same paging as list_cross_encoder_providers.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `predicate` | object | no | Predicate tree (see :class:`primer. |

## `system__find_documents`

Find document rows matching a predicate tree; same pagination as the entity ``list`` tools.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `predicate` | object | no | Predicate tree (see :class:`primer. |

## `system__find_embedding_providers`

Find embedding provider rows matching a predicate tree; same paging as list_embedding_providers.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `predicate` | object | no | Predicate tree (see :class:`primer. |

## `system__find_graph_threads`

Find the graph run rows (GraphThread) matching a predicate tree, as a page the caller can read.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `predicate` | object | no | Predicate tree (see :class:`primer. |

## `system__find_graphs`

Find the Graph rows matching a predicate tree, as a page the caller can read.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `predicate` | object | no | Predicate tree (see :class:`primer. |

## `system__find_llm_providers`

Find LLM provider rows matching a predicate tree; same paging as list_llm_providers.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `predicate` | object | no | Predicate tree (see :class:`primer. |

## `system__find_model_profiles`

Find model profile rows matching a predicate tree; same paging as list_model_profiles.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `predicate` | object | no | Predicate tree (see :class:`primer. |

## `system__find_semantic_search_providers`

Find semantic-search provider rows matching a predicate tree; same paging as list_semantic_search_providers.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `predicate` | object | no | Predicate tree (see :class:`primer. |

## `system__find_tool_approval_policies`

Find ToolApprovalPolicy rows matching a predicate tree; same pagination as ``list_tool_approval_policies``.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `predicate` | object | no | Predicate tree (see :class:`primer. |

## `system__find_toolsets`

Find Toolset rows matching a predicate tree; same pagination as ``list_toolsets``.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `predicate` | object | no | Predicate tree (see :class:`primer. |

## `system__get_active_artifact_store`

Read the artifact store selected for new artifact writes.

(no input)

## `system__get_agent`

Fetch one Agent by id and return the full row.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__get_artifact_storage_provider`

Read one stored artifact-storage provider row by id; secret fields come back masked.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__get_canvas_settings`

Read the canvas settings: media policy, strict mode and limits.

(no input)

## `system__get_channel`

Get one Channel row by id; returns the full entity.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__get_channel_provider`

Get one ChannelProvider row by id; returns the full entity.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__get_collection`

Fetch one collection by ``id``; returns the full entity row.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__get_cross_encoder_provider`

Read one stored cross-encoder provider row by id; secret fields come back masked.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__get_document`

Fetch one document row by ``id``; returns the full entity (title, meta and place in the tree, no body).

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__get_document_content`

Read a document's body from a collection's content store, as a line window.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection_id` | string | yes | Parent collection id. |
| `path` | string | yes | Document path within the collection, e. |
| `offset` | integer | no | The first line to return, 0-indexed (the ``workspace__read`` offset). |
| `limit` | integer | no | At most this many lines to return; omit for no cap. |
| `pattern` | string | no | Regular expression: only the window's lines that match it are returned, and listed in ``matches`` with their line numbers, at most 500. |

## `system__get_embedding_provider`

Read one stored embedding provider row by id; secret fields come back masked.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__get_entity_access`

Read who an entity is shared with: its owners, the per-user grants, whether it is public, and your own level on it.

| Field | Type | Required | Description |
|---|---|---|---|
| `kind` | one of `agent`, `graph`, `toolset`, `workspace_template`, `channel`, `collection`, `trigger`, `workspace`, `model_profile`, `llm_provider`, `embedding_provider`, `cross_encoder_provider`, `semantic_search_provider`, `workspace_provider`, `channel_provider` | yes | Which kind of entity. |
| `id` | string | yes | The entity's id. |

## `system__get_graph`

Fetch one Graph by id and return the full row.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__get_graph_thread`

Fetch one graph run (GraphThread) by id and return the full row.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__get_llm_provider`

Read one stored LLM provider row by id; secret fields come back masked.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__get_model_profile`

Read one stored model profile row by id.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__get_semantic_search_provider`

Read one stored semantic-search provider row by id; secret fields come back masked.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__get_tool_approval_policy`

Fetch one ToolApprovalPolicy by ``id``; returns the full entity.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__get_toolset`

Fetch one Toolset by ``id``; returns the full entity.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Entity id (case-sensitive). |

## `system__get_toolset_auth_status`

Read a toolset's sign-in status for the person this run acts for: connected, needs_sign_in, error or not_applicable, with the reason and expiry.

| Field | Type | Required | Description |
|---|---|---|---|
| `toolset_id` | string | yes | Id of the toolset to query. |

## `system__get_web_fetch_active_config`

Read where page fetches go: one fetcher (single mode) or an ordered list tried in turn (aggregated mode).

(no input)

## `system__get_web_search_active_config`

Read where web searches go: one provider (single mode) or an ordered list tried in turn (aggregated mode).

(no input)

## `system__invalidate_semantic_search_provider`

Expire the cached VectorStoreProvider adapter of one semantic-search provider row; the next search request that needs the backend rebuilds it from the stored row.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Id of the SemanticSearchProvider row whose cached VectorStoreProvider instance should be evicted. |

## `system__invoke_agent`

Run another agent once on a prompt and return its final text (a blocking subagent).

| Field | Type | Required | Description |
|---|---|---|---|
| `agent_id` | string | yes | Agent to run. |
| `prompt` | string | yes | Input for the subagent. |

## `system__list_agents`

List the Agent rows the caller can read, as a page.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |

## `system__list_artifact_storage_providers`

List artifact-storage provider rows as a page object.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |

## `system__list_channel_bindings`

List the inbound channel bindings on a channel trigger.

| Field | Type | Required | Description |
|---|---|---|---|
| `trigger_id` | string | yes | Id of the channel trigger. |

## `system__list_channel_providers`

List ChannelProvider rows (the credential sets of the configured messaging platforms) as a page.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |

## `system__list_channels`

List Channel rows (the rooms and conversations of the configured messaging platforms) as a page.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |

## `system__list_collection_documents`

List the document rows belonging to one collection, one page at a time.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |
| `collection_id` | string | yes | Collection id. |

## `system__list_collections`

List the collections the caller can read, one page at a time.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |

## `system__list_cross_encoder_providers`

List cross-encoder provider rows as a page object.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |

## `system__list_documents`

List a collection's documents by path, without bodies.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection_id` | string | yes | Parent collection id. |
| `prefix` | string | no | Optional path prefix filter, e. |
| `limit` | integer | no | Page size: at most this many entries (1 to 1000). |
| `after_path` | string | no | Page cursor: the ``next_after_path`` of the previous page (its last path). |

## `system__list_embedding_providers`

List embedding provider rows as a page object.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |

## `system__list_graph_threads`

List the graph runs (GraphThread rows) the caller can read, as a page.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |

## `system__list_graphs`

List the Graph rows the caller can read, as a page.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |

## `system__list_llm_providers`

List LLM provider rows as a page object.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |

## `system__list_model_profile_choices`

List the model profiles an agent may name, sorted by id: a page of {id, description, kind, context_length}.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of profiles returned (1-200, default 200). |
| `offset` | integer | no | Number of profiles to skip. |
| `cursor` | string | no | The ``next_cursor`` a previous call returned. |

## `system__list_model_profiles`

List model profile rows as a page object.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |

## `system__list_secrets`

List the secret rows the caller may read, as a page object (an admin lists every row; everyone else lists what they own, are granted or hold public).

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |

## `system__list_semantic_search_providers`

List semantic-search provider rows as a page object.

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |

## `system__list_tool_approval_policies`

List ToolApprovalPolicy rows as a page object (``items``, ``length``, ``total``, ``next_cursor``).

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |

## `system__list_toolset_tools`

Enumerate the tools a toolset currently exposes.

| Field | Type | Required | Description |
|---|---|---|---|
| `toolset_id` | string | yes | Id of the toolset to query. |

## `system__list_toolsets`

List Toolset rows as a page object (``items``, ``length``, ``total``, ``next_cursor``).

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | no | Maximum number of items returned (1-200, default 20). |
| `offset` | integer | no | Offset-based: number of items to skip. |
| `cursor` | string | no | Cursor-based: opaque cursor returned as ``next_cursor`` by a prior list call. |
| `order_by` | array | no | Sort spec, e. |

## `system__lookup_users`

Find users to share with by username prefix: their id and username.

| Field | Type | Required | Description |
|---|---|---|---|
| `q` | string | yes | Username prefix, case-insensitive. |
| `limit` | integer | no | - |

## `system__move_document`

Move a document from one path to another within a collection.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection_id` | string | yes | Parent collection id. |
| `from` | string | yes | Current document path. |
| `to` | string | yes | Destination document path. |

## `system__push_collection`

Push a writable git-backed collection's local document changes back to its source: one commit of the pending documents, then a direct commit to the branch or a pull request against it.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection_id` | string | yes | Collection id. |
| `message` | string | no | The commit message; one is generated when omitted. |

## `system__put_document`

Upsert a document body at a path within a collection.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection_id` | string | yes | Parent collection id. |
| `path` | string | yes | Document path within the collection, e. |
| `content` | string | yes | Raw text body, stored in the content store keyed by path. |
| `title` | string | no | Optional human-readable title; defaults to the path's final segment when omitted. |
| `meta` | object | no | Optional application-defined metadata stored on the entity. |

## `system__refresh_collection`

Re-embed every document in a collection.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection_id` | string | yes | Collection id. |

## `system__reset_prime_instructions`

Rewrite agents.

(no input)

## `system__search_collection`

Run semantic search over a collection's document contents, vectorising the query with the collection's own embedder.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection_id` | string | yes | Collection id. |
| `query` | string | yes | Free-text query string. |
| `top_k` | integer | no | Maximum number of hits to return. |

## `system__search_tools`

Find the tools that do what you need: a few words of query, the best matches first.

| Field | Type | Required | Description |
|---|---|---|---|
| `query` | string | yes | Words to match against every tool's call name and its description (plain words, no regex). |
| `limit` | integer | no | At most this many ranked tools to return; total still counts every match. |

## `system__set_active_artifact_store`

Probe an artifact-storage provider and select it for new artifact writes.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider_id` | string | yes | Artifact-storage provider id to select for new writes. |

## `system__set_entity_access`

Set who an entity is shared with: the owners, the per-user grants, the public flag, and the per-tool public list on a toolset.

| Field | Type | Required | Description |
|---|---|---|---|
| `owners` | array | yes | - |
| `grants` | object | no | - |
| `public` | boolean | no | - |
| `public_tools` | array | no | - |
| `rev` | integer | no | - |
| `kind` | one of `agent`, `graph`, `toolset`, `workspace_template`, `channel`, `collection`, `trigger`, `workspace`, `model_profile`, `llm_provider`, `embedding_provider`, `cross_encoder_provider`, `semantic_search_provider`, `workspace_provider`, `channel_provider` | yes | Which kind of entity. |
| `id` | string | yes | The entity's id. |

## `system__set_reply_binding`

Set the standing workspace reply binding so that session traffic (questions, approval requests, inform and final results) replies to a channel.

| Field | Type | Required | Description |
|---|---|---|---|
| `workspace_id` | string | yes | Id of the Workspace to update. |
| `channel_id` | string | yes | Id of the Channel to bind replies to. |
| `anchor` | string | no | Optional thread in the channel (a Slack thread ts, a Discord thread id) that every post of the workspace's sessions goes into: questions, approvals, inform and final results. |

## `system__set_web_fetch_active_config`

Choose where page fetches go: one fetcher, or an ordered list where the next fetcher is tried when one fails or returns too little text.

| Field | Type | Required | Description |
|---|---|---|---|
| `config` | SingleFetchConfig \| AggregatedFetchConfig | yes | Where page fetches go: {"mode": "single", "provider_id": "<id>"}, or {"mode": "aggregated", "provider_ids": ["<id>", ... |

## `system__set_web_search_active_config`

Choose where web searches go: one provider, or an ordered list where the next provider is tried when one fails.

| Field | Type | Required | Description |
|---|---|---|---|
| `config` | SingleProviderConfig \| AggregatedProviderConfig | yes | Where web searches go: {"mode": "single", "provider_id": "<id>"}, or {"mode": "aggregated", "provider_ids": ["<id>", ... |

## `system__switch_binding`

Hand this session off to a different agent or graph from the next turn onward.

| Field | Type | Required | Description |
|---|---|---|---|
| `kind` | one of `agent`, `graph` | yes | Whether to hand off to an agent or a graph. |
| `agent_id` | string | no | Agent to hand off to (kind='agent'). |
| `graph_id` | string | no | Graph to hand off to (kind='graph'). |
| `profile_id` | string | no | Optional model profile to apply with the switch. |
| `reason` | string | no | Why the hand-off is happening, for the transcript. |

## `system__switch_to_agent`

Hand this conversation off to another agent with a handoff prompt; the new agent takes over from the next turn.

| Field | Type | Required | Description |
|---|---|---|---|
| `agent_id` | string | yes | Agent to hand off to. |
| `prompt` | string | yes | Handoff instruction for the new agent. |

## `system__sync_collection`

Sync a git-backed collection from its source repository now: clone or fetch the configured branch and make the collection's documents equal the repository tree.

| Field | Type | Required | Description |
|---|---|---|---|
| `collection_id` | string | yes | Collection id. |

## `system__test_artifact_storage_provider`

Test a stored artifact-storage provider with a live round trip: build the store, write a temporary object, read it back and delete it.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Artifact-storage provider id. |

## `system__test_cross_encoder_provider`

Test a draft cross-encoder reranker before creating it: check the model names on the Hugging Face Hub.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider` | string | no | The provider kind of the draft. |
| `config` | object | no | The kind's connection config, as it would be saved: `{url, api_key? |
| `models` | array | no | The models the provider would carry, as rows: `[{name}]` for an embedding provider, `[{name, max_pair_length? |

## `system__test_embedding_provider`

Test a draft embedding provider before creating it: list the models its server offers, or check Hugging Face model names on the Hub.

| Field | Type | Required | Description |
|---|---|---|---|
| `provider` | string | no | The provider kind of the draft. |
| `config` | object | no | The kind's connection config, as it would be saved: `{url, api_key? |
| `models` | array | no | The models the provider would carry, as rows: `[{name}]` for an embedding provider, `[{name, max_pair_length? |

## `system__update_agent`

Replace an existing Agent in full; pass the id and the whole entity (it replaces, does not patch).

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | Agent | yes | - |

## `system__update_artifact_storage_provider`

Replace a stored artifact-storage provider row: pass id and the full entity.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | ArtifactStorageProvider | yes | - |

## `system__update_canvas_settings`

Change the canvas settings; fields you leave out keep their values.

| Field | Type | Required | Description |
|---|---|---|---|
| `agent_tools_enabled` | boolean | no | Whether the canvas toolset is exposed to agents and the tool catalogue. |
| `media_policy` | one of `any-https`, `allowlist`, `none` | no | Where a canvas may load external images and audio from: any https host, only the allowlist, or nowhere. |
| `media_allowlist` | array | no | Hosts the 'allowlist' media policy loads from, at most 100: a host name or '*. |
| `strict_mode` | boolean | no | When on, an Html element stays inert until the user clicks Run; when off, its scripts run at once. |
| `max_elements` | integer | no | The most elements a canvas holds (the root not counted). |
| `max_html_bytes` | integer | no | The most bytes of one Html element's body. |
| `max_canvas_bytes` | integer | no | The most bytes of JSON a whole canvas holds. |
| `max_events` | integer | no | How many events a canvas keeps for the agent to read. |
| `max_waking_events_per_minute` | integer | no | How many events that wake the agent one session accepts in a minute. |

## `system__update_channel`

Replace an existing Channel row; pass ``id`` and the full ``entity`` (replaces, does not patch).

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | Channel | yes | - |

## `system__update_channel_provider`

Replace an existing ChannelProvider row; pass ``id`` and the full ``entity`` (replaces, does not patch).

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | ChannelProvider | yes | - |

## `system__update_collection`

Replace an existing collection row; pass ``id`` and the full ``entity`` (replaces, does not patch).

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | Collection | yes | - |

## `system__update_cross_encoder_provider`

Replace a stored cross-encoder provider row: pass id and the full entity.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | CrossEncoderProvider | yes | - |

## `system__update_document`

Change a document's ``title`` and ``meta`` by ``id``; the body, path and place in the tree are untouched.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | Document | yes | - |

## `system__update_embedding_provider`

Replace a stored embedding provider row: pass id and the full entity.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | EmbeddingProvider | yes | - |

## `system__update_graph`

Replace an existing Graph in full; pass the id and the whole entity (it replaces, does not patch).

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | Graph | yes | - |

## `system__update_graph_thread`

Replace an existing graph run (GraphThread) in full; pass the id and the whole entity (it replaces, does not patch).

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | GraphThread | yes | - |

## `system__update_llm_provider`

Replace a stored LLM provider row: pass id and the full entity.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | LLMProvider | yes | - |

## `system__update_model_profile`

Replace a stored model profile row: pass id and the full entity.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | ModelProfile | yes | - |

## `system__update_secret`

Replace an existing secret in full (``id`` plus the complete ``entity``, not a patch); a new plaintext ``value`` is sealed, and sending back the served mask keeps the stored value.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | Secret | yes | - |

## `system__update_semantic_search_provider`

Replace a stored semantic-search provider row: pass id and the full entity.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | SemanticSearchProvider | yes | - |

## `system__update_tool_approval_policy`

Replace an existing ToolApprovalPolicy; pass ``id`` and the full ``entity`` (replaces, does not patch).

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | ToolApprovalPolicy | yes | - |

## `system__update_toolset`

Replace an existing Toolset; pass ``id`` and the full ``entity`` (replaces, does not patch).

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | - |
| `entity` | Toolset | yes | - |

## `system__wait_for_event`

Pause this turn until a platform event matching the filter occurs; the matching event is the tool result.

| Field | Type | Required | Description |
|---|---|---|---|
| `event_types` | array | yes | Event-type globs to wake on, e. |
| `fields` | array | no | Structural conditions, each {path, op: eq\|prefix\|regex, value}; paths resolve into the envelope then the payload (e. |
| `expr` | string | no | Optional rego module (package primer. |
| `timeout_seconds` | number | no | Give up after this long; the tool then returns {timed_out: true}. |

## `system__wiki_read`

Read one page of the platform wiki by path, or part of one: a #anchor section, a line window, or the window's matching lines.

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | no | Slug path of the page; '' reads the table of contents (index). |
| `offset` | integer | no | The first line to return, 0-indexed (the ``workspace__read`` offset); inside a #anchor section it counts from the section's first line, and line numbers are reported from the page's first line either way. |
| `limit` | integer | no | At most this many lines to return; omit for no cap. |
| `pattern` | string | no | Regular expression: only the window's lines that match it are returned, and listed in ``matches`` with their page line numbers, at most 500. |

## `system__wiki_search`

Search the platform wiki.

| Field | Type | Required | Description |
|---|---|---|---|
| `query` | string | yes | What to find: natural language for auto/fulltext/semantic, an exact substring for literal. |
| `mode` | one of `auto`, `semantic`, `fulltext`, `literal` | no | - |
| `path_prefix` | string | no | Restrict hits to paths under this prefix (e. |
| `limit` | integer | no | - |
