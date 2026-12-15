// check-redirects.mjs: the old-URL redirects check (docs revamp Task S2; the plan's Task S2).
//
// Every old URL in the first argument (one path per line, S1's scripts/old-urls.txt) must either
// still be a built page, so no redirect is needed, or carry an entry in src/redirects.mjs, and
// every redirect must point at a built page under the second argument (default dist). The built
// page set is the path of every index.html under dist, with a trailing slash ("/" for the root,
// which the 1.0 homepage, Task S7, builds); a redirect's target must be a content page, never a
// redirect page.
//
// Run: node scripts/check-redirects.mjs scripts/old-urls.txt dist
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { pathToFileURL } from "node:url";

import { redirects } from "../src/redirects.mjs";

// The built page set of a dist tree: every index.html names the page at its directory.
export function pageSet(root) {
  const pages = new Set();
  for (const file of walk(root)) {
    if (!file.endsWith("index.html")) continue;
    const rel = relative(root, dirname(file)).split("\\").join("/");
    // path.relative answers "" for equal paths, so the dist root index
    // maps to "/" rather than "//".
    pages.add(!rel ? "/" : `/${rel}/`);
  }
  return pages;
}

// The problems a set of old paths, a redirect map and a page set carry, one line each.
export function checkRedirects(oldPaths, redirectMap, pages) {
  const out = [];
  for (const p of oldPaths) {
    if (!pages.has(p) && !Object.hasOwn(redirectMap, p)) {
      out.push(`${p}: no built page and no redirect`);
    }
  }
  const sources = new Set(Object.keys(redirectMap));
  for (const [from, to] of Object.entries(redirectMap)) {
    if (!pages.has(to)) out.push(`${from} -> ${to}: the target is not a built page`);
    else if (sources.has(to)) out.push(`${from} -> ${to}: the target is itself a redirect page`);
  }
  return out;
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir).sort()) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === "node_modules" || entry === ".git") continue;
      walk(full, out);
    } else {
      out.push(full);
    }
  }
  return out;
}

function main() {
  const file = process.argv[2] || "scripts/old-urls.txt";
  const root = process.argv[3] || "dist";
  const oldPaths = readFileSync(file, "utf8").split("\n").map((l) => l.trim()).filter(Boolean);
  const pages = pageSet(root);
  const problems = checkRedirects(oldPaths, redirects, pages);
  const resolved = oldPaths.filter((p) => pages.has(p) || Object.hasOwn(redirects, p)).length;
  if (problems.length) {
    for (const p of problems) console.error(`check-redirects FAIL ${p}`);
    process.exit(1);
  }
  console.log(`check-redirects: OK (${resolved} of ${oldPaths.length} old paths resolved, ${pages.size} pages under ${root})`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
