import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { createRequire } from "node:module";
import { buildSync } from "esbuild";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
const require = createRequire(import.meta.url);
function bundle(file) {
  const result = buildSync({
    entryPoints: [file],
    bundle: true,
    platform: "node",
    format: "cjs",
    write: false,
    external: ["react", "react-dom", "react/jsx-runtime"],
  });
  const module = { exports: {} };
  vm.runInNewContext(result.outputFiles[0].text, {
    module,
    exports: module.exports,
    require,
    console,
    setTimeout,
    clearTimeout,
  });
  return module.exports;
}
const { faqs, faqCategories } = bundle("src/data/faqs.ts");
const originals = JSON.parse(
  fs.readFileSync("docs/faq/original-questions.json", "utf8"),
);
const { FaqAccordion } = bundle("src/components/faq/FaqAccordion.tsx");
test("Homepage answers preserve complete original source content and only reviewed HTML", () => {
  assert.equal(originals.length, 39);
  assert.equal(new Set(faqs.map((q) => q.id)).size, faqs.length);
  for (const q of faqs) {
    const source = originals.find((s) => s.sourceNumber === q.sourceNumber);
    assert.equal(q.question, source.question);
    assert.equal(q.answerHtml, source.answerHtml);
    assert.doesNotMatch(q.answerHtml, /<script|on\w+=|javascript:/i);
  }
  for (const category of faqCategories)
    assert.ok(faqs.some((q) => q.category === category.id));
});
test("All answers render without browser animation or fetch; closed answers are inert", () => {
  const html = renderToStaticMarkup(
    createElement(FaqAccordion, {
      items: faqs,
      openId: faqs[0].id,
      onToggle: () => {},
    }),
  );
  assert.equal((html.match(/aria-expanded="true"/g) || []).length, 1);
  assert.equal((html.match(/inert=""/g) || []).length, faqs.length - 1);
  for (const q of faqs) {
    assert.ok(html.includes(`id="${q.id}-answer"`));
    assert.ok(html.includes(q.answerHtml));
  }
  assert.ok(html.includes("https://investiciono-zlato.rs/contact"));
});
