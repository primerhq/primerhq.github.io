// check-retired.mjs: the retired-terms check (docs revamp Task S1; the plan's Global Constraints).
//
// Fails on any retired term found under the given path (the argument, default `src`). The retired
// vocabulary is the pre-1.0 wording the revamp removes from every surface. Terms are matched as
// case-insensitive substrings: the copy is controlled, and a miss on a casing variant is worse
// than a false positive a human resolves in one read.
//
// Markdown files (`.md`, `.mdx`) have their code removed before the scan: a field or model name
// in code is a fact about the API, while prose and frontmatter still fail on a retired term
// (lead ruling, docs revamp S6). Other files are scanned as is. URL paths are blanked for every
// file, markdown or not, because a path is machine data (the old-URL redirect map, Task S2),
// not copy.
//
// Run: node scripts/check-retired.mjs src
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";

export const RETIRED_TERMS = [
  "chats",
  "chat page",
  "control plane",
  "v2.0.0",
  "classic console",
  "mid-revamp",
  "fleets of small",
];

// One unit of text (a file's content): the retired terms it holds, one line per hit. A URL path
// (a run that starts with a slash) is blanked in place before the scan, so hit line numbers
// still hold, since the term it may carry is the vocabulary the path redirects away from, not
// copy.
export function checkText(text) {
  const low = text.toLowerCase();
  const scan = low.replace(/\/[\w./-]+/g, (m) => " ".repeat(m.length));
  const out = [];
  for (const term of RETIRED_TERMS) {
    let from = 0;
    while (from <= scan.length) {
      const at = scan.indexOf(term, from);
      if (at === -1) break;
      const lineNo = text.slice(0, at).split("\n").length;
      const line = text.split("\n")[lineNo - 1].trim().slice(0, 100);
      out.push(`line ${lineNo}: retired term "${term}" (${line})`);
      from = at + term.length;
    }
  }
  return out;
}

// Code identifiers are facts about the API (a field or model name in code),
// so a markdown file's code is not copy: fenced code blocks and code spans
// are removed before the retired-term scan. Prose and frontmatter are still
// checked (a term in a frontmatter title still fails).
export function stripCode(markdown) {
  // Blank a fence's content but keep its newlines, so a hit below the fence
  // still reports the file's real line number.
  let out = markdown.replace(/```[\s\S]*?```/g, (m) => m.replace(/[^\n]/g, " "));
  out = out.replace(/``[^`\n]*``/g, "");
  out = out.replace(/`[^`\n]*`/g, "");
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
  const root = process.argv[2] || "src";
  const problems = [];
  let files = 0;
  for (const file of walk(root)) {
    const raw = readFileSync(file);
    if (raw.includes(0)) continue; // binary (a font, an image): not copy
    files += 1;
    const name = relative(root, file);
    const text = raw.toString("utf8");
    const markdown = name.endsWith(".md") || name.endsWith(".mdx");
    for (const line of checkText(markdown ? stripCode(text) : text)) {
      problems.push(`${relative(process.cwd(), file)}: ${line}`);
    }
  }
  if (problems.length) {
    for (const p of problems) console.error(`check-retired FAIL ${p}`);
    process.exit(1);
  }
  console.log(`check-retired: OK (${files} text files under ${root})`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
