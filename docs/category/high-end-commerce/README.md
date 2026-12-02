# High-End Commerce category redesign

Owner reference: attachment 9b36a3f2-9afc-460b-9cb4-ea9b12a92ba9, 2026-12-02.

Scope: primary Zlatne pločice hero, factual purity/manufacturer/packaging benefits, text-only denomination anchors, toolbar, category-only photographic cards and one guide banner. Shared commerce and lower SEO remain intact. Baseline: docs/category-content-mapping.md and docs/category/original-content.json. Original H1 capitalization and introductory typo are retained rather than silently corrected.

The production category had no verified standalone promotion. The banner reuses the fourth audited education destination, “Kupovna i otkupna cena zlata: Stvarni trošak ulaganja”, and its original description. It appears after four items only in the unfiltered gallery with eight or more items on page one. Existing guide links below the SEO remain present.

## Assets

Original catalog-N.png files remain unchanged. scripts/prepare-category-assets.mjs creates separate lossless WebP cutouts; product-assets.json records source paths and crop bounds. Exterior neutral pixels connected to the boundary receive transparency. Row interiors are protected to retain the white C. Hafner header and all printed marks. Retained opaque RGB is not recolored, sharpened or generated. Transparent edge quality is constrained by original 350px source resolution; this is not new high-resolution product photography.

Five generated empty/editorial scenes are optimized locally: espresso and champagne display backgrounds, desktop hero, dedicated mobile hero and guide banner. The guide mobile image is an intentional left-side crop. Hero product is a separate original 10g C. Hafner cutout. These environments are editorial illustrations, not proof of stock, origin, premises or certificates. No generated product is offered for sale.

## Verification status

Build, lint, TypeScript and existing 13 test files passed during implementation. Category assertions cover original SEO, shared product identity, real destinations and local scene assets. Four source cutouts were inspected and a white-header extraction defect corrected.

Browser visual quality gate remains OPEN. CUA blocked the existing localhost tab with a browser URL-policy rejection before rendering. No alternate browser or automation workaround was attempted. Required viewport screenshots (1920, 1440, 1280, 1024, 768, 430, 390, 375), responsive visual assessment and live Quick Buy verification are not completed. Do not describe this work as visually approved or release-ready.
