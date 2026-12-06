import assert from "node:assert/strict";
import { test } from "node:test";
import { RETIRED_TERMS, checkText } from "../check-retired.mjs";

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
