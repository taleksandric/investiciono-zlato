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
const { InvestmentJournal } = bundle(
  "src/components/home/InvestmentJournal.tsx",
);
const { blogArticles } = bundle("src/data/blogArticles.ts");
const html = renderToStaticMarkup(createElement(InvestmentJournal));
test("journal retains all original article copy and destinations without animation", () => {
  for (const article of blogArticles) {
    assert.ok(html.includes(article.href));
    assert.ok(html.includes(article.title.replaceAll("&", "&amp;")));
    assert.ok(html.includes(article.excerpt.replaceAll("&", "&amp;")));
  }
  assert.equal((html.match(/<h1/g) || []).length, 0);
  assert.equal((html.match(/<article/g) || []).length, 3);
});
test("editorial images are local optimized assets with descriptive alternatives", () => {
  for (const article of blogArticles.slice(0, 3)) {
    assert.ok(article.alt.startsWith("Urednička ilustracija"));
    assert.ok(
      fs.statSync(`public/images/blog/${article.image}.webp`).size < 350000,
    );
  }
});
