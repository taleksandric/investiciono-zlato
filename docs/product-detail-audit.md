# Private Showroom — Phase 01 audit

Audited 3 December 2026. This is a local frontend prototype; production Magento was read only. No order, review, login or payment was submitted.

## Source inventory

Public source text, configurable JSON, gallery URLs, metadata and JSON-LD are archived in `docs/product/{gold-10g,plate-1,ducat,silver}.json`. Sanitized original description and lower tab HTML is also retained in `src/data/product/details.json`. Production routes remain unchanged.

| Product / original path | Lager SKU / RSD | Advance SKU / RSD | Availability in source |
| --- | --- | --- | --- |
| C. Hafner 10 g — `/zlatna-poluga-10g.html` | CHFG10GS / 139303.66 | CHFG10GA / 138643.46 | Both salable |
| Argor-Heraeus 1 g — `/argor-heraeus-gold-bar-1g.html` | AHGB1GS / 16043.48 | AHGB1GA / 15520.89 | Stock unavailable, advance salable |
| Franc Jozef — `/mali-dukat-franc-jozef-3-49-g.html` | DUC1FJS / 50611.42 | DUC1FJA / 50155.46 | Stock unavailable, advance salable |
| Engelhard silver 10 oz — `/srebrna-poluga-10-oz.html` | ENGAG10OZS / 192289 | None | Stock salable |

The audited configurable products have no default selection and no quantity tiers. The prototype consequently requires explicit option selection, even for stock-only products. Empty advance attributes on silver do not produce a fictional radio option. No synthetic tier prices are displayed. Tier fixtures exist only in unit tests.

## Advance conflict — owner decision outstanding

The product disclaimer states working days **08–17**, minimum **100,000 RSD**, delivery **2–4 weeks**. The general terms at `https://investiciono-zlato.rs/opsti-uslovi-kupovine` state **08–16**. A working-day/holiday calendar and exact mixed-cart minimum scope were not established. The owner was asked which hours apply; no answer was received during implementation.

Advance prices and original conditions remain inspectable, with a visible explanation. Advance submission is blocked in PDP, Quick Buy, sticky action and cart mutations/restoration. It must not be enabled by guessing timezone hours or treating an order minimum as a per-product minimum. Future Magento must evaluate the approved calendar, order scope, stock and prices server-side.

## Purchase behavior

`productPurchase.mjs` evaluates mode, availability, integer quantity, merged cart quantities, applicable tier, price and eligibility. Totals use integer minor RSD units. Existing prototype limit is 99 per line, explicitly disclosed; it is not claimed to be real inventory. Canonical stock lines and distinct `::advance` lines preserve mode/SKU identity. The shared mini-cart and Quick Buy use the same audited prices. Existing cart entries are revalidated on restore and mutation.

The original Buy Now view script invokes its Buy Now model and submits the configured Magento product form. No original transaction was attempted; final production checkout routing was not exercised. Here **Dodaj u korpu** opens the shared cart, while **Kupi odmah** adds once and opens its existing non-transactional review. A submission lock prevents immediate duplicate activation. There is no real checkout.

For the primary product, 2 stock units total **278607.32 RSD** before display rounding. Price per gram on PDP follows the original **gross-weight** basis (stock unit / 10); shared investment/card pure-gold calculations retain their separate labels and formulas. Indicative buyback is independently sourced and does not change the selling total. Exact product update time is unavailable, so only the actual audit date is displayed. The global header quote age is not a retail product timestamp.

## Gallery and scope

Original front and reverse photography only. The source full-image URLs provide only 342–500 px originals, not usable high-resolution macro sources. Original files are retained beside optimized WebP and alpha exterior studio derivatives. No engravings or product details were generated. The fullscreen source view is limited to original resolution and explicitly discloses it; true high-resolution cursor macro zoom remains dependent on better source assets.

Gallery uses shared state across embedded/fullscreen views, native dialog shell, keyboard arrows, pointer swipe, thumbnails, wishlist and comparison. Native Escape, focus restoration and scroll lock are preserved. Lower tabs, descriptions and review source remain archived for a separate visual phase, per the request's permission to preserve them in the existing data architecture. The primary page links directly to the original complete content. No lower-section redesign is included.

PDP and gallery are lazy route chunks. No homepage map/history/3D component is mounted by PDP entry. GSAP entrance and gallery transitions have reduced-motion paths and cleanup. Sticky purchase uses the same quantity/mode and hides for overlays and the footer. The four audited existing paths are the only new local PDP routes; unaudited weights continue to their original destinations.

## Verification

Build, lint, TypeScript and behavioral suite are run before commit. Browser captures are in `docs/product/screenshots`. At 1920, 1440, 1280, 1024, 768, 430, 390 and 375 px: one H1, no document horizontal overflow, no broken loaded image. Browser checks cover stock quantity 2 and cart total, Buy Now review, blocked advance, real alternate photo, fullscreen/source view, Escape and focus return, and mobile sticky/footer exclusion. Unit checks cover unavailable stock, stock-only configuration, missing price, invalid/fractional/excess quantity, existing-cart bounds and synthetic mode-specific tier/minimum rules. Reduced motion is implemented and source-reviewed; no OS reduced-motion emulation was performed. Touch swipe handler is implemented; physical touch-device testing remains outstanding.

Vite retains warnings for existing lazy map/3D chunks above 500 kB. Full production SEO/no-JS/HTTP/schema reconciliation is a Magento release requirement, not certified by these prototype checks.
