// The homepage checks (docs revamp Task S7). Run after `npm run build`; they read
// dist/index.html and the CSS Astro bundles for the page, plus src/data/media.json
// (the single source for the hero recordings).
import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const dist = new URL("../../dist/", import.meta.url);
const src = new URL("../../src/", import.meta.url);
const html = readFileSync(new URL("index.html", dist), "utf8");
const STORIES = ["story-a", "story-b", "story-c"];

// The homepage's CSS: Astro links bundled stylesheets under dist/_astro (fonts plus the
// page's own sheet) or inlines a small one in a <style> block.
const cssHrefs = [...new Set([...html.matchAll(/href=["']([^"']+\.css)["']/g)].map((m) => m[1]).filter((h) => h.startsWith("/_astro/")))];
let css = "";
for (const h of cssHrefs) css += readFileSync(new URL("." + h, dist), "utf8") + "\n";
for (const m of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) css += m[1] + "\n";
assert.ok(css.length > 0, "the homepage carries its styles (a linked or inlined stylesheet)");

test("the hero holds the three stories in order", () => {
  const vids = [...html.matchAll(/<video[^>]*>/g)].map((m) => m[0]);
  assert.equal(vids.length, 3);
  for (const v of vids) assert.match(v, /muted[^>]*loop[^>]*playsinline|playsinline[^>]*muted/);
  const at = STORIES.map((name) => html.indexOf(`/media/${name}.mp4`));
  assert.ok(at[0] > 0 && at[0] < at[1] && at[1] < at[2]);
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
// present for every story, so the lead can fill real values in one place.
const media = JSON.parse(readFileSync(new URL("data/media.json", src), "utf8"));
for (const name of STORIES) {
  test(`media.json ${name} carries every field the homepage reads`, () => {
    const m = media[name];
    for (const field of ["mp4", "webm", "poster", "width", "height", "duration", "uploadDate", "caption", "steps", "name", "description"]) {
      assert.ok(m[field] !== undefined, `${name}.${field} is missing`);
    }
    assert.match(m.mp4, /^\/media\/story-[abc]\.mp4$/);
    assert.match(m.webm, /^\/media\/story-[abc]\.webm$/);
    assert.match(m.poster, /^\/media\/story-[abc]-poster\.webp$/);
    assert.equal(m.width, 1040);
    assert.equal(m.height, 650);
  });
}

// The final clips are cut: duration and uploadDate are real values (an ISO 8601
// duration and a date), never the "TBD" placeholders.
for (const name of STORIES) {
  const m = media[name];
  for (const field of ["duration", "uploadDate"]) {
    assert.notEqual(m[field], "TBD", `${name}.${field} is still "TBD"`);
  }
}

// The descriptions are the record of what each cut shows (docs revamp final fix):
// pin them exactly, so a later edit cannot drift from the cut without a test change.
const DESCRIPTIONS = {
  "story-a":
    "A daily GitHub digest, built by the primer agent from one ask. It makes a workspace for the job, starts a session that keeps watch, and one scheduled trigger starts a fresh digest session every morning at 08:00 UTC.",
  "story-b":
    "A nightly scheduled trigger starts a graph. A researcher writes the report, a critic checks it, and a router sends the two back to each other with the critic's feedback until the critic approves.",
  "story-c":
    "Three child sessions compare web frameworks at the same time. Multiplexed Chat shows them in one view, each with its own colour and id, and the main session answers with a bar chart, a pick and two replies to press.",
};
for (const name of STORIES) {
  test(`media.json ${name} description matches the recorded cut`, () => {
    assert.equal(media[name].description, DESCRIPTIONS[name]);
  });
}
