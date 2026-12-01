# Category listing audit — 1 December 2026

## Inspected sources
- https://investiciono-zlato.rs/zlatne-plocice.html — direct public HTML snapshot, 13 real products. Semantic original copy and metadata archived in `category/original-content.json`, listing price configurations in `category/listing-products.json`. No form keys or customer information retained.
- Every product detail URL in listing-products.json was fetched to inspect original imagery, SKU, overview, weight, purity evidence, availability and buyback display.
- https://investiciono-zlato.rs/zlatne-poluge.html — distinct 50/100/250/500/1000 g and ounce hierarchy.
- https://investiciono-zlato.rs/zlatne-plocice/zlatna-plocica-20g.html — existing SEO landing page, retained even when absent from parent listing dataset.
- https://investiciono-zlato.rs/investiciono-srebro.html — standalone silver category; do not invent silver coin subcategories from the visual reference.
- https://investiciono-zlato.rs/brend/argor_heraeus — manufacturer destination. All eight original brand URLs remain in the global navigation/data.

## Findings and implementation
Original H1 is “Zlatne Pločice” (capitalization retained). Category has weight links 0.5, 1, 2, 5, 10, 20 g, four general manufacturer shortcuts, but actual filter facets contain C. Hafner (9) and Argor-Heraeus (4). Only these two are shown as relevant manufacturer shortcuts. The general shortcuts to Münze Österreich and Royal Mint remain available through global navigation; do not imply their products occur in this listing.

Original layered navigation supports brand, price bands and weight. Prototype supports multi-select brand/weight/availability and numeric/range prices, actual disjunctive counts, removal chips and one shared drawer/dropdown state. Availability is derived from the selected **Lager cena** variant: Argor advance variants may be salable while lager variants are not. Those products direct buyers to the source instead of adding an unavailable lager option. Gift simple products explicitly show “Na stanju” in their PDPs.

Product list has grid/list modes, Quick View, wishlist, compare, add-to-cart, quantity variants and 40/80 page-size controls. The prototype uses eight products per page to make pagination reviewable with the 13-product snapshot, plus explicit load-more. No fabricated total counts. Source sorts include newest/name/price/weight and internal metadata fields (Dodatni text, Eng naziv, Single dodatni text, Stiker). Only meaningful sorts supported by verified local attributes are implemented; publication dates and internal metadata sorts are not fabricated. Default is source listing order. Added pure-metal-price sorting uses the shared purity-adjusted calculation.

Two existing shared products retain their approved 29.11.2026 snapshot; eleven additional products use the 01.12.2026 snapshot. Both dates are disclosed; individual Quick Buy/cart dates remain accurate. No live-price claim. No real stock quantity is inferred; the established prototype quantity cap applies. Empty tier arrays were found: advance-price variants are **not** quantity tiers. Buyback is available for three gift products and displayed as a secondary value, never used for cart totals. No buyback emphasis toggle is necessary.

Original product descriptions and purity references include strong certification, ethical and financial statements; preserved as source material, not independently verified new promises. Source `kvalieta` typo, “najpovoljnijim”, categorical safety/return language and LBMA certification wording require owner review before production. Existing product-card branding and original photos remain; generated photo is editorial only.

No approved standalone promotion with a verified destination was found in the captured listing items (non-product slots are present). No invented discount/banner inserted. Dynamic recently-viewed visitor counters/reviews are not simulated. Source blog headings, descriptions and four article links are retained below listing. FAQ uses two complete existing pricing answers, not invented category answers.

## Architecture and routes
Local fully designed route: `/zlatne-plocice.html`; query parameters `brand`, `weight`, `min`, `max`, `availability`, `sort`, `view`, `p`, `loaded`. Anchors retain original production URLs; only implemented paths and home are intercepted for prototype navigation. Weight and manufacturer destinations remain actual production anchors, not fictitious local pages. No PDP/checkout redesign.

App remains the single cart/wishlist/comparison and overlay owner. Header/Panel, ProductCard, ProductPrice, ProductActions, ProductGallery, ProductSpecifications, QuickBuyDrawer, QuantitySelector, ProductComparison, MiniCart, FaqAccordion and NewsletterFooter are reused. Tab-session persistence holds only local commerce IDs/quantities, no personal information. Homepage is lazy-loaded separately: category entry does not import Three.js scene, MapLibre or homepage storytelling modules. New products are excluded from the approved homepage Investment Builder recommendation dataset.

## Hyvä migration and limitations
Map Category data to Magento category CMS/attributes and product collections. Map pure filtering/sorting/query logic to layered navigation and Alpine; production URL/canonical ownership stays Magento's. Keep important H1, copy, links and FAQ server-rendered. Prototype noindex remains. Metadata/canonical inventory is archived; no duplicate BreadcrumbList/Product/FAQ schema added. Production initial-HTML SEO/crawl validation remains required.

Actual Magento AJAX, orders, authentication, backend wishlist/compare, stock synchronization, subscription and promotion scheduling are deliberately absent. Additional category pages need their own audited content, catalog and dedicated artwork; the reusable model is ready without manufacturing dozens of pages.

## Verification — 2026-12-01
Build, ESLint, TypeScript and all 13 Node test files pass. Five dedicated category cases cover query round trips, filters, fine-metal sorting, registry/assets and rendered SEO content. Browser checks covered all eight requested widths (1920, 1440, 1280, 1024, 768, 430, 390, 375), with one H1 and no page horizontal overflow. Checked combined filters, empty results/reset, both views, sorting/back history, pagination/load more, Quick Buy/cart handoff, wishlist and comparison. Reduced-motion behavior was reviewed in code; OS-level emulation and production no-JS SEO were not verified. Original structured-data blocks are archived in schema-inventory.json, not injected into the prototype.

## Owner refinement — 2026-12-01
Resumed the interrupted category refinement in the same checkout. Integrated the hero photograph with a soft edge and dedicated mobile frame; compact weight links retain their complete accessible anchor text and original URLs. Manufacturer links use a consistent compact row. Replaced the browser select with a styled disclosure supporting keyboard navigation, Escape, focus restoration and focus-leave/outside dismissal. Rebuilt investment rows with stable image/details/price/action columns and a stacked mobile layout. Wishlist and comparison stay together; gallery mobile actions use three labeled icon targets and a compact add label. No catalog values or original SEO prose changed.

Validation for this refinement: build, lint, TypeScript and all 13 Node test files pass (existing large-chunk build warning remains). Browser measurements checked gallery and investment views at 1920/1440/1280/1024/768/430/390/375 without page overflow; one category H1. Visually inspected 1440 desktop and 390/375 mobile. Exercised sort selection with arrows/Enter, gallery/list switching, Quick Buy opening/Escape and comparison toggle. Reduced-motion support reviewed in existing helpers and utility classes; OS emulation not performed. No production SEO or remote delivery claim.
