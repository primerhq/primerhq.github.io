import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightLlmsTxt from "starlight-llms-txt";
import linksValidator from "starlight-links-validator";
import { redirects } from "./src/redirects.mjs";

// The Primer website and docs (docs revamp Task S1). Starlight serves the docs from the
// src/content/docs/docs/ content root under /docs/; the homepage is a custom page in the same
// project (Task S7). The sidebar lists the full docs tree now, so a page that does not exist
// yet simply does not render its link until its task lands.
export default defineConfig({
  site: "https://primerhq.github.io",
  redirects,
  integrations: [
    starlight({
      title: "Primer",
      description: "The self-hosted operating system for AI agents.",
      lastUpdated: true,
      customCss: ["./src/styles/theme.css"],
      components: {
        Head: "./src/components/Head.astro",
      },
      plugins: [
        starlightLlmsTxt(),
        linksValidator(),
      ],
      sidebar: [
        // The four docs groups (spec 4.2). "Get started" is explicit; the other three groups
        // autogenerate by directory (lead ruling), so the writers who land those pages order
        // with sidebar.order frontmatter and never edit this file. Starlight 0.43 refuses a
        // build when an explicit slug names no content entry, so Get started lists only the
        // pages that exist.
        {
          label: "Get started",
          items: [
            { label: "What is Primer", slug: "docs" },
            { label: "Install", slug: "docs/install" },
            { label: "Quickstart", slug: "docs/quickstart" },
            { label: "Core concepts", slug: "docs/concepts" },
          ],
        },
        {
          label: "Guides",
          items: [{ autogenerate: { directory: "docs/guides" } }],
        },
        {
          label: "Run in production",
          items: [{ autogenerate: { directory: "docs/production" } }],
        },
        {
          label: "Reference",
          items: [{ autogenerate: { directory: "docs/reference" } }],
        },
      ],
    }),
  ],
});
