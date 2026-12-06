// The old-URL redirect map (docs revamp Task S2, consumed by astro.config.mjs).
//
// One entry per old path in scripts/old-urls.txt that is not served by a built page, mapping the
// old path to the nearest new page. Astro emits each entry as a meta-refresh page at build time,
// which a static host such as GitHub Pages serves with status 200 (an instant meta-refresh with a
// canonical link, which search engines treat as a permanent move). Two old paths are not entries.
// "/docs/reference/cli/" survives as a built page (the CLI reference kept its path). The root is
// served by the 1.0 homepage (Task S7), a built page, so the old root URL needs no redirect.
//
// Nearest new page, per group: the channels and workspaces sections go to their guides; the
// embedding section goes to the knowledge guide (it covers collections, documents and the search
// providers); the features and graphs sections go to the concepts page, which names each of them;
// llm-providers goes to the models guide, mcp-server to the mcp guide, and observability and
// workers to production/setup, which documents the metrics endpoint and the worker; the cookbook,
// dropped in 1.0, and the cross-cutting reference pages without a 1.0 successor (rest-api-overview
// goes to the reference index, troubleshooting to the docs index) go to the docs index or the
// reference index; the old per-resource REST pages go to the tag page that owns the resource; the
// toolset and web sections go to the guide that owns the workflow or the tag page of the tool.
export const redirects = {
  // The old channels section, now one guide.
  "/docs/channels/channel-providers/": "/docs/guides/channels/",
  "/docs/channels/channel-reply-binding/": "/docs/guides/channels/",
  "/docs/channels/channel-rules/": "/docs/guides/channels/",
  "/docs/channels/channels/": "/docs/guides/channels/",
  "/docs/channels/overview/": "/docs/guides/channels/",
  // The old cookbook, dropped in 1.0; the docs index is the nearest landing.
  "/docs/cookbook/app-builder/": "/docs/",
  "/docs/cookbook/code-interpreter/": "/docs/",
  "/docs/cookbook/compliance-sweep/": "/docs/",
  "/docs/cookbook/fanout-code-review/": "/docs/",
  "/docs/cookbook/harness-packaging/": "/docs/",
  "/docs/cookbook/incident-responder/": "/docs/",
  "/docs/cookbook/iterative-web-research/": "/docs/",
  "/docs/cookbook/mcp-service/": "/docs/",
  "/docs/cookbook/meta-agent-builder/": "/docs/",
  "/docs/cookbook/onboarding-assembly/": "/docs/",
  "/docs/cookbook/overview/": "/docs/",
  "/docs/cookbook/policy-desk/": "/docs/",
  "/docs/cookbook/rag-knowledge-base/": "/docs/",
  "/docs/cookbook/release-conductor/": "/docs/",
  "/docs/cookbook/scheduled-stock-monitor/": "/docs/",
  "/docs/cookbook/self-improving-skill/": "/docs/",
  "/docs/cookbook/support-desk/": "/docs/",
  "/docs/cookbook/tiered-help-desk/": "/docs/",
  // The old embedding section, now part of the knowledge guide.
  "/docs/embedding/collections-and-documents/": "/docs/guides/knowledge/",
  "/docs/embedding/cross-encoder-providers/": "/docs/guides/knowledge/",
  "/docs/embedding/embedding-providers/": "/docs/guides/knowledge/",
  "/docs/embedding/internal-collections/": "/docs/guides/knowledge/",
  "/docs/embedding/overview/": "/docs/guides/knowledge/",
  "/docs/embedding/semantic-search-providers/": "/docs/guides/knowledge/",
  // The old features section, spread over the concepts page, the guides and the docs index.
  // Harnesses has no 1.0 page (no model, router or endpoint in the pinned tree), so it lands on
  // the docs index.
  "/docs/features/agents/": "/docs/concepts/",
  "/docs/features/chats/": "/docs/concepts/",
  "/docs/features/harnesses/": "/docs/",
  "/docs/features/llm-providers/": "/docs/guides/models/",
  "/docs/features/mcp-server/": "/docs/guides/mcp/",
  "/docs/features/observability/": "/docs/production/setup/",
  "/docs/features/triggers/": "/docs/concepts/",
  "/docs/features/workers/": "/docs/production/setup/",
  // The old getting-started pair.
  "/docs/getting-started/introduction/": "/docs/",
  "/docs/getting-started/quickstart/": "/docs/quickstart/",
  // The old graphs section, now the concepts page's Graphs section.
  "/docs/graphs/graph-node-types/": "/docs/concepts/",
  "/docs/graphs/graph-templating/": "/docs/concepts/",
  "/docs/graphs/graphs/": "/docs/concepts/",
  "/docs/graphs/overview/": "/docs/concepts/",
  // The old per-resource REST pages, now the tag page that owns the resource. Auth and API
  // Tokens lands on the auth tag (its first subject). Harnesses has no 1.0 API surface, so it
  // lands on the reference index.
  "/docs/reference/api-agents/": "/docs/reference/api/agents/",
  "/docs/reference/api-auth-tokens/": "/docs/reference/api/auth/",
  "/docs/reference/api-channels/": "/docs/reference/api/channels/",
  "/docs/reference/api-chats/": "/docs/reference/api/sessions/",
  "/docs/reference/api-graphs/": "/docs/reference/api/graphs/",
  "/docs/reference/api-harnesses/": "/docs/reference/",
  "/docs/reference/api-knowledge/": "/docs/reference/api/documents/",
  "/docs/reference/api-providers/": "/docs/reference/api/providers/",
  "/docs/reference/api-sessions/": "/docs/reference/api/sessions/",
  "/docs/reference/api-tool-approval/": "/docs/reference/api/tool_approval_policies/",
  "/docs/reference/api-toolsets/": "/docs/reference/api/toolsets/",
  "/docs/reference/api-triggers/": "/docs/reference/api/triggers/",
  "/docs/reference/api-workers-health/": "/docs/reference/api/workers/",
  "/docs/reference/api-workspaces/": "/docs/reference/api/workspaces/",
  // The old reference pages that lost their 1.0 shape.
  "/docs/reference/env-vars/": "/docs/reference/configuration/",
  "/docs/reference/mcp-server-reference/": "/docs/guides/mcp/",
  "/docs/reference/rest-api-overview/": "/docs/reference/",
  "/docs/reference/troubleshooting/": "/docs/",
  // The old toolsets section.
  "/docs/toolsets/overview/": "/docs/concepts/",
  "/docs/toolsets/toolsets-approvals/": "/docs/guides/people-in-the-loop/",
  "/docs/toolsets/toolsets-external/": "/docs/guides/mcp/",
  "/docs/toolsets/toolsets-python/": "/docs/concepts/",
  "/docs/toolsets/toolsets-system/": "/docs/reference/tools/system/",
  // The old web section, now the tag pages of the web tools.
  "/docs/web/overview/": "/docs/reference/",
  "/docs/web/web-fetch-http/": "/docs/reference/api/web-fetch/",
  "/docs/web/web-search-providers/": "/docs/reference/api/web-search/",
  // The old workspaces section, now one guide plus the concepts page.
  "/docs/workspaces/overview/": "/docs/guides/workspaces/",
  "/docs/workspaces/workspace-providers/": "/docs/guides/workspaces/",
  "/docs/workspaces/workspace-templates/": "/docs/guides/workspaces/",
  "/docs/workspaces/workspace-toolset/": "/docs/guides/workspaces/",
  "/docs/workspaces/workspaces-and-sessions/": "/docs/concepts/",
  "/docs/workspaces/yielding-tools/": "/docs/guides/people-in-the-loop/",
};
