import assert from "node:assert/strict";
import { test } from "node:test";

import { checkRedirects } from "../check-redirects.mjs";
import { redirects } from "../../src/redirects.mjs";

test("an old path with no page and no redirect fails", () => {
  assert.match(checkRedirects(["/docs/features/chats/"], {}, new Set()).join("\n"), /features\/chats/);
});
test("a redirect to a page that does not exist fails", () => {
  assert.match(checkRedirects(["/a/"], { "/a/": "/b/" }, new Set()).join("\n"), /\/b\//);
});
test("the console's Docs link is covered", () => {
  assert.ok(Object.hasOwn(redirects, "/docs/getting-started/introduction/"));
});
test("a covered old path and existing targets pass", () => {
  assert.deepEqual(
    checkRedirects(
      ["/", "/docs/reference/cli/", "/docs/old/"],
      { "/docs/old/": "/docs/" },
      new Set(["/", "/docs/", "/docs/reference/cli/"]),
    ),
    [],
  );
});
test("a redirect into another redirect fails", () => {
  assert.match(
    checkRedirects(["/a/", "/b/"], { "/a/": "/b/", "/b/": "/c/" }, new Set(["/a/", "/b/", "/c/"])).join("\n"),
    /itself a redirect/,
  );
});
test("every entry of the redirect map points at a path", () => {
  for (const [from, to] of Object.entries(redirects)) {
    assert.match(from, /^\/[^/][^"]*\/$/, `old path without a trailing slash: ${from}`);
    assert.match(to, /^\/[^/][^"]*\/$/, `target without a trailing slash: ${to}`);
  }
});
