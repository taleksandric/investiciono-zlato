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
const { GoldThroughTheAges } = bundle(
  "src/components/home/GoldThroughTheAges.tsx",
);
const { goldHistory } = bundle("src/data/goldHistory.ts");
const html = renderToStaticMarkup(createElement(GoldThroughTheAges));
const normalize = (text) =>
  text
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
const inventory = JSON.parse(
  fs.readFileSync("docs/seo/homepage-inventory.json", "utf8"),
);
test("all four original SEO paragraphs survive independently of animated articles", () => {
  const staticHtml = html.replace(/<article\b[\s\S]*?<\/article>/g, "");
  const paragraphs = [...staticHtml.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(
    (m) => normalize(m[1]),
  );
  for (const id of ["P29", "P30", "P31", "P32"])
    assert.ok(
      paragraphs.includes(
        normalize(inventory.paragraphs.find((p) => p.id === id).text),
      ),
      id,
    );
  assert.ok(
    normalize(staticHtml).includes(
      normalize(inventory.headings.find((h) => h.id === "H16").text),
    ),
  );
  assert.match(
    staticHtml,
    /href="https:\/\/investiciono-zlato.rs\/cena-zlata"[^>]*>Cena zlata/,
  );
  assert.doesNotMatch(html, /<h1\b/);
});
test("all five periods and bypass link are present before animations run", () => {
  assert.equal(goldHistory.length, 5);
  assert.equal(new Set(goldHistory.map((p) => p.id)).size, 5);
  for (const period of goldHistory) {
    assert.ok(html.includes(`id="history-${period.id}"`));
    assert.ok(html.includes(period.description));
    assert.ok(period.sources.length > 0);
  }
  assert.ok(html.includes('href="#gold-history-end"'));
  assert.ok(html.includes('id="gold-history-end"'));
});
test("every responsive scene asset exists locally within the media budget", () => {
  let total = 0;
  for (const period of goldHistory)
    for (const key of ["desktopImage", "mobileImage", "supportingImage"]) {
      const file = `public${period[key]}`;
      const bytes = fs.readFileSync(file);
      assert.equal(bytes.subarray(8, 12).toString(), "WEBP");
      total += bytes.length;
    }
  assert.ok(total < 2_100_000, `media budget exceeded: ${total}`);
});
