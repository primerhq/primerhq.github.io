import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { docsSchema } from "@astrojs/starlight/schema";

// The docs collection: every docs page lives under src/content/docs/docs/ and serves under
// /docs/ (the content root is src/content/docs, so the slugs start with "docs/").
const docs = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/docs" }),
  schema: docsSchema(),
});

export const collections = { docs };
