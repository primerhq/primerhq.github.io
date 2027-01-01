import assert from "node:assert/strict";
import { test } from "node:test";
import { checkFile, checkPage } from "../check-built.mjs";

// The page helper assembles the built-page shape check-built.mjs reads: the head (the title, the
// description, the canonical, the Open Graph and Twitter tags, the JSON-LD scripts) and the body
// (the h1s and the code blocks). Every field defaults to a value that passes the rules, so a test
// that names one field fails for exactly that rule.
const SITE = "https://primerhq.github.io";

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function page(fields = {}) {
  const path = fields.path ?? "/docs/what-is-primer/";
  const h1 = fields.h1 ?? 1;
  const h1Text = fields.h1Text ?? "What is Primer";
  const title = fields.title ?? "What is Primer: the self-hosted OS for AI agents";
  const description = fields.description ??
    "Primer is the self-hosted operating system for AI agents. For long-horizon, always-on work, agents run as sessions and pick up where they left off.";
  const ld = fields.ld ?? (path === "/"
    ? ["Organization", "WebSite", "SoftwareApplication", "VideoObject", "VideoObject", "VideoObject"]
    : ["TechArticle", "BreadcrumbList"]);
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<link rel="canonical" href="${SITE}${path}">`,
    `<meta property="og:image" content="${SITE}/og/primer-card.png">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    ...ld.map((t) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": t })}</script>`),
    `<script>var decoy = "<h1>never visible</h1>";</script>`,
  ].join("\n");
  const body = [
    Array.from({ length: h1 }, () => `<h1>${esc(h1Text)}</h1>`).join(""),
    fields.code ? `<pre><code>${esc(fields.code)}</code></pre>` : "",
  ].join("\n");
  return { path, html: `<!doctype html><html lang="en"><head>${head}</head><body>${body}</body></html>` };
}

test("a page with two h1 fails", () => {
  assert.match(checkPage(page({ h1: 2 })).join("\n"), /exactly one h1/);
});
test("a description that opens with the title fails", () => {
  assert.match(checkPage(page({ title: "Install Primer", description: "Install Primer " + "x".repeat(120) }))
    .join("\n"), /opens with the title/);
});
test("the homepage without VideoObject fails", () => {
  assert.match(checkPage(page({ path: "/", ld: ["Organization", "WebSite", "SoftwareApplication"] }))
    .join("\n"), /VideoObject/);
});
test("a quickstart block starting with $ fails", () => {
  assert.match(checkPage(page({ code: "$ docker run" })).join("\n"), /prompt/);
});
test("the primary text is in the HTML without scripts", () => {
  assert.deepEqual(checkPage(page({ path: "/docs/", h1Text: "What is Primer" })), []);
});
test("a title outside 30 to 60 characters fails", () => {
  assert.match(checkPage(page({ title: "Install Primer" })).join("\n"), /30 to 60/);
});
test("a description outside 120 to 160 characters fails", () => {
  assert.match(checkPage(page({ description: "Too short." })).join("\n"), /120 to 160/);
});
test("a description with an apostrophe passes at full length", () => {
  const d =
    "The page you asked for does not exist. Primer's docs home, guides and reference moved with the 1.0 revamp; the docs index points to every current page.";
  assert.equal(d.length, 151);
  assert.deepEqual(checkPage(page({ description: d })), []);
});
test("the docs index page without TechArticle fails", () => {
  const html = page({ path: "/docs/" }).html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/g,
    "",
  );
  assert.match(checkPage({ path: "/docs/", html }).join("\n"), /TechArticle/);
});
test("an image over the 200 KB cap fails", () => {
  assert.match(checkFile("img.png", 300 * 1024).join("\n"), /max/);
});
test("a poster under the 500 KB cap passes", () => {
  assert.deepEqual(checkFile("media/story-a-poster.webp", 450 * 1024), []);
});
test("a poster over the 500 KB cap fails", () => {
  assert.match(checkFile("media/story-a-poster.webp", 510 * 1024).join("\n"), /max/);
});
test("a video over the 4 MB cap fails", () => {
  assert.match(checkFile("story-a.mp4", 5 * 1024 * 1024).join("\n"), /max/);
});
test("a small video passes", () => {
  assert.deepEqual(checkFile("story-a.mp4", 1024 * 1024), []);
});
test("a missing canonical fails", () => {
  const p = page({});
  assert.match(checkPage({ path: p.path, html: p.html.replace(/<link rel="canonical"[^>]*>/, "") })
    .join("\n"), /canonical/);
});
test("a static-build redirect page passes the content rules", () => {
  // Astro's redirectTemplate output (Task S2), transient by construction (robots noindex), so
  // only the canonical rule holds.
  const html =
    `<!doctype html><title>Redirecting to: /docs/guides/channels/</title>` +
    `<meta http-equiv="refresh" content="0;url=/docs/guides/channels/">` +
    `<meta name="robots" content="noindex">` +
    `<link rel="canonical" href="${SITE}/docs/guides/channels/">` +
    `<body><a href="/docs/guides/channels/">Redirecting</a></body>`;
  assert.deepEqual(checkPage({ path: "/docs/channels/channels/", html }), []);
});
test("a redirect page without an absolute canonical fails", () => {
  const html =
    `<title>Redirecting to: /docs/</title>` +
    `<meta http-equiv="refresh" content="0;url=/docs/">` +
    `<link rel="canonical" href="/docs/">`;
  assert.match(checkPage({ path: "/docs/old/", html }).join("\n"), /canonical/);
});
test("a missing og:image or twitter:card fails", () => {
  const p = page({});
  const stripped = p.html.replace(/<meta property="og:image"[^>]*>/, "").replace(/<meta name="twitter:card"[^>]*>/, "");
  const out = checkPage({ path: p.path, html: stripped }).join("\n");
  assert.match(out, /og:image/);
  assert.match(out, /twitter:card/);
});
test("an img without alt, width or height fails", () => {
  const p = page({});
  const withImg = p.html.replace("</body>", `<img src="/x.png" alt="a"><img src="/y.png" alt="b" width="10" height="5"></body>`);
  assert.match(checkPage({ path: p.path, html: withImg }).join("\n"), /img/);
});
test("an em dash in visible text fails", () => {
  const p = page({});
  const withDash = p.html.replace("</body>", `<p>old copy \u2014 retired</p></body>`);
  assert.match(checkPage({ path: p.path, html: withDash }).join("\n"), /dash/);
});
test("a docs page without TechArticle fails", () => {
  assert.match(checkPage(page({ path: "/docs/", ld: ["BreadcrumbList"] })).join("\n"), /TechArticle/);
});
test("the homepage without Organization fails", () => {
  assert.match(checkPage(page({ path: "/", ld: ["WebSite", "SoftwareApplication", "VideoObject", "VideoObject", "VideoObject"] }))
    .join("\n"), /Organization/);
});
