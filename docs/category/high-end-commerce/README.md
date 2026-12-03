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

## Owner correction — uniform photo surfaces

The owner rejected textured photographic backgrounds and damaged-looking cutouts. Category cards now display complete original catalog photographs on one uniform white studio surface, with separate top/bottom space for controls and no hover enlargement. Generated cutouts/backgrounds are retained as archived assets but are not rendered in listing cards. Gallery prices use one editorial typeface, weight, size and lining numerals for the full amount including RSD. Lower SEO prose retains its exact HTML and links, with full-width headings and two readable desktop text columns in a wider 1440px region; mobile remains a single column.

### Follow-up: warm grey and editorial reading layout

Owner rejected white photo surfaces. All gallery surfaces now use flat warm grey #E5E0D8. Complete source photos are retained and use a light multiply blend to integrate their white exterior; this can modestly warm the displayed package tones, without modifying source files or clipping packaging. Lower SEO is divided only at existing H2 boundaries; concatenation of the fragments exactly reproduces the original HTML. The introduction sits beside the existing locally stored hands editorial illustration (provenance in the Why Invest in Gold asset documentation), with remaining complete topics in a two-column desktop layout and single-column mobile layout. No paragraphs or links are collapsed or removed.

### Unified cards — 2026-12-03

The owner selected the homepage card as the common gallery design. ProductCard now has one rendering path for both category and homepage: canonical name, verified specifications, shared ProductPrice calculations, availability, full-width purchase action and lower Quick Buy/wishlist/comparison actions. Photo hover and #F8F3ED surfaces remain. Responsive actions may wrap on narrow two-column mobile cards rather than overflow. Category regression checks now assert identical homepage/category markup. Specialized cart, calculator and comparison presentations retain their task-specific controls.

### Investment list follow-up

The owner requested the list view be brought into the same visual family. Rows now have a bounded 1600px width, larger cream photo surfaces, shared authentic alternate-image hover, Josefin titles and aligned price/action columns. Specifications, unit and fine-gram pricing, buyback where available, shared wishlist/comparison/cart remain intact. Unavailable products use the existing Quick Buy purchase-options action. Mobile stacks pricing and actions below the photo/details pair.
