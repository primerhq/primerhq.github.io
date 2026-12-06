# Primer website and docs

The website at https://primerhq.github.io. An Astro project built on Starlight: a custom homepage,
the Primer docs, a generated reference and built-in SEO. This project replaces the retired Python
generator in place.

## Commands

- `npm ci` installs the exact pinned dependencies (Node 24).
- `npm run build` builds the site to `dist/`; the build runs the internal link validator.
- `npm run check` runs the test suite (`node --test`), the retired-terms check over `src/` and the
  built-site check over `dist/` (one H1, title and description length, canonical and social tags,
  image attributes, no dashes, no `$ ` code prompts, the JSON-LD the page needs, the image and
  video size limits). CI runs install, build and check on every pull request.
- `npm run dev` serves the site locally with rebuilds.

## Layout

- `src/content/docs/docs/` is the docs content root; every docs page serves under `/docs/`.
  Starlight's sidebar groups (Get started, Guides, Run in production, Reference) live in
  `astro.config.mjs`.
- `src/components/Head.astro` is the Starlight head override: the document title and description,
  the canonical, the Open Graph and Twitter tags with the 1200 by 630 social image
  (`public/og/primer-card.png`), and the JSON-LD (TechArticle and BreadcrumbList on docs pages).
- `src/styles/theme.css` maps Primer's console palette and type (IBM Plex Sans and Mono) onto
  Starlight's color variables, in light and dark.
- `src/redirects.mjs` maps every old site URL (recorded in `scripts/old-urls.txt`) to its new page;
  Astro serves the map as redirect pages at build time.
- `public/` is copied to the build as is (`robots.txt`, the social image).

## Writing a page

- The frontmatter `title` is the page's document title and its H1. Keep it 30 to 60 characters
  (a short name plus a colon clause, for example "What is Primer: the self-hosted OS for AI
  agents") and do not add a `#` heading in the body, which would be a second H1.
- The frontmatter `description` is the meta description: 120 to 160 characters, not a restatement
  of the title, not ending in a call to action.
- Code blocks show commands a reader copies as is, without a `$ ` prompt.
- No em or en dashes anywhere; the retired-terms check fails the build on the pre-1.0 vocabulary.
- Images carry `alt`, `width` and `height`, and stay under 200 KB (the two video posters under
  500 KB); MP4 videos stay under 4 MB.
