import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { buildSync } from "esbuild";
const result = buildSync({
  entryPoints: ["src/utils/newsletter.ts"],
  bundle: true,
  platform: "node",
  format: "cjs",
  write: false,
});
const module = { exports: {} };
vm.runInNewContext(result.outputFiles[0].text, {
  module,
  exports: module.exports,
});
const { validateNewsletter } = module.exports;
test("Newsletter requires valid email and explicit consent", () => {
  for (const value of [
    "",
    "hello",
    "a@",
    "a@b",
    "a b@example.test",
    "a@@example.test",
  ])
    assert.ok(validateNewsletter(value, true));
  assert.ok(validateNewsletter("preview@example.test", false));
  assert.equal(validateNewsletter(" preview@example.test ", true), null);
  assert.ok(validateNewsletter("a".repeat(250) + "@example.test", true));
});
