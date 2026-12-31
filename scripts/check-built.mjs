// check-built.mjs: the built-site check (docs revamp Task S1, Review Focus 3 and 5).
//
// It reads the built `dist/` directory (the argument, default `dist`) and fails, naming file and
// rule, when a built HTML page has: not exactly one h1; a title outside 30 to 60 characters; a
// description outside 120 to 160 characters or opening with the title; no absolute
// https://primerhq.github.io canonical; no og:image or twitter:card; an img without alt, width or
// height; an em or en dash in visible text; a code block whose text starts with "$ "; on "/" no
// JSON-LD with Organization, WebSite, SoftwareApplication and three VideoObject; on a "/docs/" page
// no TechArticle and BreadcrumbList; or when any file under dist breaks the image or video size
// limits. Visible text is the HTML with the script and style blocks removed, so text that only a
// script would emit (Review Focus 3) is not counted as present. A static-build redirect page
// (Task S2's meta-refresh documents, robots noindex by construction) is transient, so it holds
// the canonical rule only, and its target mapping is check-redirects' job.
//
// Run: node scripts/check-built.mjs dist
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";

const SITE = "https://primerhq.github.io";
// Global Constraints: the image and video size limits.
const IMAGE_MAX = 500 * 1024;
const IMAGE_MAX_SMALL = 200 * 1024;
// The video posters are the only images allowed above the small limit (the plan names them by
// role; in the build they are the story posters under /media/).
const POSTER_NAMES = new Set(["story-a-poster.webp", "story-b-poster.webp", "story-c-poster.webp"]);
const VIDEO_MAX = 4 * 1024 * 1024;
const IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif", ".svg"]);
const VIDEO_EXT = new Set([".mp4", ".webm", ".mov", ".m4v"]);

function escRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Strip the blocks a no-JS reader never sees, so "the text is in the HTML" means "in the HTML a
// crawler reads", not "in a script's string".
function visibleHtml(html) {
  return html.replace(/<script\b[\s\S]*?<\/script>/gi, " ").replace(/<style\b[\s\S]*?<\/style>/gi, " ");
}

function unescape(s) {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

// The JSON-LD blobs of one page, concatenated (the check counts @type names across them).
function jsonLd(html) {
  const out = [];
  for (const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    out.push(m[1]);
  }
  return out.join("\n");
}

function ldCount(ld, type) {
  const re = new RegExp(`"${type}"`, "g");
  return (ld.match(re) || []).length;
}

// One built page: { path, html } where path is the URL path ("/", "/docs/", "/docs/install/").
export function checkPage({ path, html }) {
  const out = [];
  const visible = visibleHtml(html);
  const canonical = (html.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i) || [])[0];
  const canonicalHref = canonical ? (canonical.match(/href=["']([^"']*)["']/i) || [])[1] : "";
  if (!canonicalHref) {
    out.push("missing canonical link");
  } else if (!canonicalHref.startsWith(SITE)) {
    out.push(`canonical is not absolute to ${SITE} (got ${canonicalHref})`);
  }
  // A static-build redirect page, the Astro meta-refresh document for an old URL (docs revamp
  // Task S2, robots noindex by construction). It is transient, so the content rules do not
  // apply; the mapping it points at is check-redirects' job, and the canonical is the one rule
  // it still holds.
  if (/<meta\b[^>]*http-equiv=["']refresh["'][^>]*>/i.test(html)) return out;
  const h1s = visible.match(/<h1[\s>]/gi) || [];
  if (h1s.length !== 1) out.push(`expected exactly one h1, found ${h1s.length}`);
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1];
  const t = title ? unescape(title).trim() : "";
  if (!t) {
    out.push("missing <title>");
  } else if (t.length < 30 || t.length > 60) {
    out.push(`title is ${t.length} characters (want 30 to 60)`);
  }
  const metaDesc = (html.match(/<meta\b[^>]*name=["']description["'][^>]*>/i) || [])[0];
  const descMatch = metaDesc ? metaDesc.match(/content=(?:"([^"]*)"|'([^']*)')/i) : null;
  const description = descMatch ? descMatch[1] ?? descMatch[2] : undefined;
  const d = description !== undefined ? unescape(description).trim() : "";
  if (!d) {
    out.push("missing meta description");
  } else {
    if (d.length < 120 || d.length > 160) out.push(`description is ${d.length} characters (want 120 to 160)`);
    if (t && d.startsWith(t)) out.push("description opens with the title");
  }
  if (!/<meta\b[^>]*property=["']og:image["'][^>]*>/i.test(html)) out.push("missing og:image");
  if (!/<meta\b[^>]*name=["']twitter:card["'][^>]*>/i.test(html)) out.push("missing twitter:card");
  for (const img of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = img[0];
    const missing = ["alt", "width", "height"].filter((a) => !new RegExp(`\\b${a}=["']`, "i").test(tag));
    if (missing.length) out.push(`an img is missing ${missing.join(", ")} (src ${tag.match(/src=["']([^"']*)["']/i)?.[1] || "?"})`);
  }
  if (/\u2014|\u2013/.test(visible)) out.push("an em or en dash in visible text");
  for (const code of html.matchAll(/<code\b[^>]*>([\s\S]*?)<\/code>/gi)) {
    const text = unescape(code[1].replace(/<[^>]+>/g, "")).replace(/^\s+/, "");
    if (text.startsWith("$ ")) out.push(`a code block starts with a "$ " prompt (${JSON.stringify(text.slice(0, 40))})`);
  }
  const ld = jsonLd(html);
  if (path === "/") {
    for (const type of ["Organization", "WebSite", "SoftwareApplication"]) {
      if (ldCount(ld, type) < 1) out.push(`homepage JSON-LD is missing ${type}`);
    }
    const videos = ldCount(ld, "VideoObject");
    if (videos < 3) out.push(`homepage JSON-LD needs three VideoObject entries, found ${videos}`);
  } else if (path.startsWith("/docs/")) {
    for (const type of ["TechArticle", "BreadcrumbList"]) {
      if (ldCount(ld, type) < 1) out.push(`docs page JSON-LD is missing ${type}`);
    }
  }
  return out;
}

// The image and video size limits for one file under dist.
export function checkFile(name, size) {
  const out = [];
  const ext = "." + name.split(".").pop().toLowerCase();
  if (IMAGE_EXT.has(ext)) {
    const max = POSTER_NAMES.has(name.split("/").pop()) ? IMAGE_MAX : IMAGE_MAX_SMALL;
    if (size > max) out.push(`image is ${Math.round(size / 1024)} KB (max ${Math.round(max / 1024)} KB)`);
  } else if (VIDEO_EXT.has(ext)) {
    if (size > VIDEO_MAX) out.push(`video is ${Math.round(size / 1024 / 1024 * 10) / 10} MB (max 4 MB)`);
  }
  return out;
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

// One path convention for every path-keyed rule (homepage, docs pages, the
// quickstart prompt rule): an index page keeps its trailing slash, so the path
// is the URL the page serves at (dist/docs/index.html is "/docs/").
function urlPathFor(distRoot, file) {
  let rel = relative(distRoot, file).split("\\").join("/");
  if (rel.endsWith(".html")) rel = rel.slice(0, -".html".length);
  if (rel === "index") return "/";
  if (rel.endsWith("/index")) return "/" + rel.slice(0, -"/index".length) + "/";
  return "/" + rel;
}

function main() {
  const distRoot = process.argv[2] || "dist";
  const problems = [];
  let pages = 0;
  for (const file of walk(distRoot)) {
    const rel = relative(distRoot, file).split("\\").join("/");
    const name = rel.split("/").pop();
    if (name.toLowerCase().endsWith(".html")) {
      pages += 1;
      const path = urlPathFor(distRoot, file);
      for (const rule of checkPage({ path, html: readFileSync(file, "utf8") })) {
        problems.push(`${path}: ${rule}`);
      }
    } else {
      for (const rule of checkFile(name, statSync(file).size)) {
        problems.push(`/${rel}: ${rule}`);
      }
    }
  }
  if (problems.length) {
    for (const p of problems) console.error(`check-built FAIL ${p}`);
    process.exit(1);
  }
  console.log(`check-built: OK (${pages} pages under ${distRoot})`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
