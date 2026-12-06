import assert from "node:assert/strict";
import { test } from "node:test";
import { RETIRED_TERMS, checkText, stripCode } from "../check-retired.mjs";

test("a retired term fails", () => {
  assert.match(checkText("open the chats page").join("\n"), /chats/);
});
test("every retired term fails, case insensitively", () => {
  for (const term of RETIRED_TERMS) {
    const out = checkText("copy with " + term.toUpperCase() + " inside").join("\n");
    assert.match(out, new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `missing: ${term}`);
  }
});
test("clean copy passes", () => {
  assert.deepEqual(checkText("sessions park on people and events"), []);
});
test("a plain word that contains a term is reported only on the term itself", () => {
  // "chats" is a term; "chat" alone is not retired vocabulary.
  assert.deepEqual(checkText("a chat between two agents"), []);
});

// The code-aware scan (lead ruling, docs revamp S6): a term in code is a
// fact about the API and passes; in prose or in a frontmatter title it fails.
test("a term inside a code span passes", () => {
  assert.deepEqual(checkText(stripCode("the `chats` key of the channel config")), []);
});
test("a term inside a fenced code block passes", () => {
  assert.deepEqual(
    checkText(stripCode("```\nchats.enabled: false\n```")),
    [],
  );
});
test("a term in prose still fails", () => {
  assert.match(checkText(stripCode("open the chats page")).join("\n"), /chats/);
});
test("a term in a frontmatter title still fails", () => {
  const md = '---\ntitle: "The chats page"\ndescription: clean copy here.\n---\nBody copy.';
  assert.match(checkText(stripCode(md)).join("\n"), /chats/);
});
test("a term in a double backtick span passes", () => {
  assert.deepEqual(checkText(stripCode("calls ``chats`` on the provider")), []);
});
test("a hit below a fence reports the real line number", () => {
  const md = ["copy", "more copy", "```", "chats.enabled: false", "still code", "```", "open the chats page"].join("\n");
  // "open the chats page" is real line 7; the 3-line fence above it must not shift the report.
  const out = checkText(stripCode(md)).join("\n");
  assert.match(out, /^line 7: retired term "chats"/);
  assert.match(out, /open the chats page/);
});

// URL paths are machine data (the old-URL redirect map, Task S2). A term inside a path passes;
// in the prose around the path it still fails.
test("a retired term inside a URL path passes", () => {
  assert.deepEqual(checkText('"/docs/features/chats/": "/docs/concepts/"'), []);
});
test("a retired term in the prose around a URL still fails", () => {
  assert.match(
    checkText("the old /docs/features/chats/ page was the chats page").join("\n"),
    /chats/,
  );
});
