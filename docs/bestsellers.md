# Bestsellers and Quick Buy

The homepage adds only Bestsellers, after Trust & Heritage. Existing sections are preserved. The market section remains unmounted.

Reusable components: ProductCard, ProductGallery, ProductPrice, ProductSpecifications, QuantitySelector, ProductActions (compare; wishlist removed 2026-12-04), QuickBuyDrawer, ProductComparison. Data remains in src/data/products.ts. Price and gold-content calculations are framework-independent in src/utils/productPricing.mjs. App owns the single pre-existing cart, lifted out of Header, plus session-local comparison. No backend or persistence/authentication is introduced.

Pure content = gross grams × fineness fraction; price per pure gram uses the applicable unit price. The 13.96 g ducat contains 13.76456 g at 986/1000. Optional verified quantity tiers are supported in cards, Quick Buy and mini-cart; no tiers were invented. All visible prices/availability are labeled dated snapshots. Prices are not connected to the header spot feed. Data URLs and photo provenance are in assets.md and product records.

One native Panel remains mounted through Quick Buy → mini-cart; no second modal/backdrop or lock gap. The quick panel has independently scrolling details and fixed footer controls. Local demo cart permits reviewing the flow without implying unavailable products can actually be ordered. Quantity cap 99 is a prototype limit, not a stock claim. Actual stock limits may be provided in future Magento data.

Motion: GSAP masked heading/intro/stagger, short outgoing/incoming filter transition, original-image hover crossfade, subtle scale for single-view products, 440 ms drawer entrance and independent backdrop fade, gallery crossfade. Reduced-motion disables these effects. No generated missing views or fabricated discounts.

Verification: production build, lint, typecheck and five test suites. Pricing tests cover pure-content conversion, missing metadata, tier selection and shared cart totals, integer/invalid/limited quantities. Browser checks: category filters, gallery arrow/thumbnail/keyboard, wishlist and comparison consistency, comparison table, quantity increment/direct entry, Quick Buy→cart, correct subtotal, cart quantity/removal, Escape/focus restoration, one modal and retained scroll lock. DOM responsive checks at 1920/1440/1280/1024/768/430/390/375 found no page overflow; all local images loaded. Desktop and 375px drawer visually inspected, including sticky total/purchase area. Physical touch swiping and OS reduced-motion toggle were not exercised. Native touch handlers and CSS/JS reduced-motion branches are implemented.

Known limitations: session-only local saved/cart state; no live retail stock/price service or verified bestseller sales data. No quantity tier data was available. Existing lazy Three.js chunk triggers Vite's >500 kB warning (140 kB gzip). Git remote delivery must be verified separately.
