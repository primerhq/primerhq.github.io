// The old-URL redirect map (docs revamp Task S1, consumed by astro.config.mjs).
//
// Empty until Task S2 fills it: one entry per path in scripts/old-urls.txt, old path to the
// nearest new page. Astro serves each entry as a real redirect page at build time.
export const redirects = {};
