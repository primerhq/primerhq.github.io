// The homepage checks (docs revamp Task S7). Run after `npm run build`; they read
// dist/index.html and the CSS Astro bundles for the page, plus src/data/media.json
// (the single source for the two hero recordings).
import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const dist = new URL("../../dist/", import.meta.url);
const src = new URL("../../src/", import.meta.url);
const html = readFileSync(new URL("index.html", dist), "utf8");

// The homepage's CSS: Astro links bundled stylesheets under dist/_astro (fonts plus the
// page's own sheet) or inlines a small one in a <style> block.
const cssHrefs = [...new Set([...html.matchAll(/href=["']([^"']+\.css)["']/g)].map((m) => m[1]).filter((h) => h.startsWith("/_astro/")))];
let css = "";
for (const h of cssHrefs) css += readFileSync(new URL("." + h, dist), "utf8") + "\n";
for (const m of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) css += m[1] + "\n";
assert.ok(css.length > 0, "the homepage carries its styles (a linked or inlined stylesheet)");

test("the hero holds both stories side by side, A first", () => {
  const vids = [...html.matchAll(/<video[^>]*>/g)].map((m) => m[0]);
  assert.equal(vids.length, 2);
  for (const v of vids) assert.match(v, /muted[^>]*loop[^>]*playsinline|playsinline[^>]*muted/);
  assert.ok(html.indexOf("story-a") < html.indexOf("story-b"));
});

test("reduced motion stops autoplay", () => {
  assert.match(html, /prefers-reduced-motion/);
});

test("the H1 is the category line", () => {
  assert.match(html, /<h1[^>]*>The self-hosted operating system for AI agents<\/h1>/);
});

test("the stories stack below 760px", () => {
  // The build minifies "@media (max-width: 760px)" to "@media (width<=760px)"; accept both.
  assert.match(css, /@media\s*\((?:max-width:\s*760px|width\s*<=\s*760px)/);
});

// Every media.json field the VideoObject JSON-LD and the <video> tags read is
// present for both stories, so the lead can fill real values in one place.
const media = JSON.parse(readFileSync(new URL("data/media.json", src), "utf8"));
for (const name of ["story-a", "story-b"]) {
  test(`media.json ${name} carries every field the homepage reads`, () => {
    const m = media[name];
    for (const field of ["mp4", "webm", "poster", "width", "height", "duration", "uploadDate", "caption", "steps", "name", "description"]) {
      assert.ok(m[field] !== undefined, `${name}.${field} is missing`);
    }
    assert.match(m.mp4, /^\/media\/story-[ab]\.mp4$/);
    assert.match(m.webm, /^\/media\/story-[ab]\.webm$/);
    assert.match(m.poster, /^\/media\/story-[ab]-poster\.webp$/);
    assert.equal(m.width, 960);
    assert.equal(m.height, 600);
  });
}

// While the lead has not cut the final clips, duration and uploadDate are "TBD";
// print a warning (never fail) so a build run with them still in place says so.
for (const name of ["story-a", "story-b"]) {
  const m = media[name];
  for (const field of ["duration", "uploadDate"]) {
    if (m[field] === "TBD") {
      console.warn(`media.json: ${name}.${field} is still "TBD"; the lead fills it in before merge`);
    }
  }
}
