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
        // The four docs groups (spec 4.2). Starlight 0.43 refuses a build when a sidebar slug
        // names no content entry, so each task that lands a page registers its items here.
        {
          label: "Get started",
          items: [
            { label: "What is Primer", slug: "docs" },
          ],
        },
        {
          label: "Guides",
          items: [],
        },
        {
          label: "Run in production",
          items: [],
        },
        {
          label: "Reference",
          items: [],
        },
      ],
    }),
  ],
});
