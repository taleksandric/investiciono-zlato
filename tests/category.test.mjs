import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import fs from "node:fs";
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
    URLSearchParams,
    URL,
  });
  return module.exports;
}
const { parseBrowse, serializeBrowse, browseProducts, emptyBrowse } = bundle(
  "src/utils/categoryBrowsing.ts",
);
const { platesCategory, commerceProducts } = bundle("src/data/categories.ts");
const { default: CategoryPage } = bundle("src/pages/CategoryPage.tsx");
test("Combined multi-value filters use actual catalog and price bounds", () => {
  const s = {
    ...emptyBrowse,
    brand: ["Argor-Heraeus"],
    weight: ["5", "10"],
    min: "70000",
  };
  const rows = browseProducts(platesCategory.products, s);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].grams, 10);
  assert.equal(
    browseProducts(platesCategory.products, {
      ...emptyBrowse,
      min: "500000",
      max: "1",
    }).length,
    0,
  );
  assert.equal(
    browseProducts(platesCategory.products, {
      ...emptyBrowse,
      availability: ["available"],
    }).length,
    9,
  );
});
test("URL round trip, invalid input and finite page constraints", () => {
  const state = {
    ...emptyBrowse,
    brand: ["C. Hafner", "Argor-Heraeus"],
    weight: ["0.5", "5"],
    min: "1",
    max: "40000",
    sort: "fine",
    view: "investment",
    page: 2,
    loaded: 1,
  };
  assert.equal(
    JSON.stringify(parseBrowse(serializeBrowse(state))),
    JSON.stringify(state),
  );
  const bad = parseBrowse(
    "?p=-3&loaded=NaN&min=abc&max=-1&sort=hack&view=unknown",
  );
  assert.equal(bad.page, 1);
  assert.equal(bad.loaded, 0);
  assert.equal(bad.min, "");
  assert.equal(bad.max, "");
  assert.equal(bad.sort, "recommended");
});
test("Fine metal sorting divides by purity-adjusted weight", () => {
  const sample = [
    { id: "a", price: 100, grams: 1, purity: 0.5 },
    { id: "b", price: 150, grams: 1, purity: 1 },
  ];
  assert.deepEqual(
    Array.from(
      browseProducts(sample, { ...emptyBrowse, sort: "fine" }),
      (p) => p.id,
    ),
    ["b", "a"],
  );
  for (const sort of ["price", "price-desc", "weight", "weight-desc", "name"])
    assert.equal(
      browseProducts(platesCategory.products, { ...emptyBrowse, sort }).length,
      13,
    );
});
test("All listing products belong to the shared cart registry with unique IDs", () => {
  assert.equal(platesCategory.products.length, 13);
  assert.equal(
    new Set(commerceProducts.map((p) => p.id)).size,
    commerceProducts.length,
  );
  for (const p of platesCategory.products) {
    assert.ok(commerceProducts.some((q) => q.id === p.id));
    assert.ok(fs.existsSync("public" + p.image));
    assert.ok(p.price > 0);
  }
});
test("Category server-rendered markup preserves source H1, SEO content and real links", () => {
  const html = renderToStaticMarkup(
    createElement(CategoryPage, {
      category: platesCategory,
      products: platesCategory.products,
      state: emptyBrowse,
      update: () => {},
      onFilters: () => {},
      saved: [],
      compared: [],
      onSave: () => {},
      onCompare: () => {},
      onQuick: () => {},
      onAdd: () => {},
      onComparison: () => {},
    }),
  );
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.ok(html.includes(platesCategory.h1));
  const { editorialSections } = bundle(
    "src/components/category/CategoryEditorial.tsx",
  );
  const fragments = editorialSections(platesCategory.seoHtml);
  assert.equal(fragments.join(""), platesCategory.seoHtml);
  for (const fragment of fragments) assert.ok(html.includes(fragment));
  assert.ok(html.includes("zlatne-plocice/zlatna-plocica-20g.html"));
  assert.ok(html.includes("Prikazano 8 od 13 proizvoda"));
  assert.doesNotMatch(platesCategory.seoHtml, /<script|onerror=|javascript:/i);
  const original = JSON.parse(
    fs.readFileSync("docs/category/original-content.json"),
  );
  assert.equal(original.seoHtml, platesCategory.seoHtml);
  assert.equal(original.intro, platesCategory.intro);
});

test("Upper category navigation keeps six source links, text-only weights and route selection", () => {
  const { CategoryNavigation } = bundle(
    "src/components/category/CategoryNavigation.tsx",
  );
  const parent = renderToStaticMarkup(
    createElement(CategoryNavigation, { category: platesCategory }),
  );
  assert.equal((parent.match(/aria-current="page"/g) || []).length, 1);
  for (const link of platesCategory.subcategories)
    assert.ok(parent.includes(link.href));
  assert.doesNotMatch(parent, /<img/);
  const { FilterFields } = bundle(
    "src/components/category/CategoryFilters.tsx",
  );
  const brands = renderToStaticMarkup(
    createElement(FilterFields, {
      group: "brand",
      products: platesCategory.products,
      state: emptyBrowse,
      update: () => {},
    }),
  );
  for (const manufacturer of platesCategory.manufacturers) {
    assert.ok(brands.includes(manufacturer.href));
    assert.ok(brands.includes(manufacturer.logo));
  }
  assert.ok(!parent.includes("Kolekcije proizvođača"));
  const child = {
    ...platesCategory,
    path: new URL(platesCategory.subcategories[2].href).pathname,
  };
  const childHtml = renderToStaticMarkup(
    createElement(CategoryNavigation, { category: child }),
  );
  assert.equal((childHtml.match(/aria-current="page"/g) || []).length, 1);
  assert.ok(
    childHtml.includes(
      `href="${platesCategory.subcategories[2].href}" aria-current="page"`,
    ),
  );
  const absent = renderToStaticMarkup(
    createElement(CategoryNavigation, {
      category: { ...platesCategory, subcategories: [], manufacturers: [] },
    }),
  );
  assert.doesNotMatch(absent, /<nav/);
});

test("Gallery presentation preserves canonical names and exposes detail actions without specifications", () => {
  const { galleryTitle, galleryAvailability } = bundle(
    "src/utils/productDisplay.ts",
  );
  const { ProductCard } = bundle("src/components/products/ProductCard.tsx");
  const product = platesCategory.products[0];
  assert.equal(galleryTitle(product), "Zlatna pločica 0,5 g");
  assert.equal(
    galleryTitle({
      name: "Zlatna pločica za krštenje 2g Zlatni Standard",
      manufacturer: "C. Hafner",
    }),
    "Zlatna pločica za krštenje 2 g Zlatni Standard",
  );
  assert.equal(galleryAvailability(product), "Dostupno");
  const props = {
    product,
    saved: false,
    compared: false,
    onSave: () => {},
    onCompare: () => {},
    onQuick: () => {},
    onAdd: () => {},
  };
  const gallery = renderToStaticMarkup(
    createElement(ProductCard, { ...props, listing: true }),
  );
  assert.ok(gallery.includes(product.name));
  assert.ok(gallery.includes(product.href));
  assert.ok(gallery.includes("Brzi pregled"));
  assert.match(gallery, /Finoća/);
  assert.match(gallery, /RSD\/g/);
  const home = renderToStaticMarkup(createElement(ProductCard, props));
  assert.ok(home.includes("Finoća"));
  assert.equal(gallery, home);
  const unavailable = renderToStaticMarkup(
    createElement(ProductCard, {
      ...props,
      listing: true,
      product: platesCategory.products.find((p) => p.available === false),
    }),
  );
  assert.ok(unavailable.includes("Opcije kupovine"));
  assert.ok(!unavailable.includes("Dodaj u korpu"));
});

test("Photographic assets preserve catalog identity and stay local", () => {
  for (const product of platesCategory.products) {
    const scene = platesCategory.gallery[product.id];
    assert.ok(scene);
    assert.ok(fs.existsSync("public" + scene.cutout));
    assert.ok(fs.existsSync("public" + scene.backdrop));
  }
  const { CategoryGuide } = bundle("src/components/category/CategoryGuide.tsx");
  const html = renderToStaticMarkup(
    createElement(CategoryGuide, { guide: platesCategory.education[3] }),
  );
  assert.ok(html.includes(platesCategory.education[3].href));
  assert.doesNotMatch(html, /data-product-id/);
});
