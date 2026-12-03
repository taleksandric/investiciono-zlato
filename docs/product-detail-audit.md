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

## Owner-requested visual simplification — 3 December 2026

The owner rejected the initial stone gallery and fragmented purchase hierarchy. The revised PDP uses a contained 1560px composition, flat warm photo surface and intact original photographs (without studio alpha edges). Heading and compact mode choices precede quantity/total and one dominant add button; Buy Now is a secondary text action. Weight destinations remain visible as links. Original advance conditions and gram/buyback information remain in semantic native details elements, present in HTML; advance conditions open automatically when advance is selected. No source wording, pricing rule or eligibility block was removed. This supersedes the initial dark gallery art direction for PDP.

Responsive DOM checks repeated at all eight required widths: one H1 and no horizontal document overflow. Mobile quantity 2 gives 278607 RSD after display rounding; advance selection opens its conditions and keeps submission disabled. New visual captures: `docs/product/refinement/`.

### Second owner refinement: purchase hierarchy

The owner also rejected the first calm revision as confusing. PDP now presents a single prominent amount above compact mode controls, followed by quantity beside the primary add action. Selecting a mode updates that amount; for multiple units it becomes the explicitly labeled total, with a smaller per-unit breakdown. Before an explicit choice, the labeled stock reference price is shown without preselecting or enabling purchase. Prices are no longer duplicated inside PDP radio options (Quick Buy retains its priced choices). Gallery surface is warm taupe and the desktop composition is contained to 1380px. Eight-width overflow checks, quantity behavior and advance-condition blocking were rechecked. Latest captures use `refinement/*-v2.png`.

## Phase 02 — complete lower PDP, 2026-12-03

Re-read all four public source pages and their public Magento `review/product/listAjax` endpoints. Sanitized findings (no form keys, cookies or personal submissions) are in `product/phase02/source-audit.json`. All four review responses were empty; no average, count, rating or customer was invented. No explicit Magento related-product block was found. Recommendations are visibly grouped catalog-derived alternatives by metal, category/family, manufacturer and weight, not claimed Magento merchandising relationships. Gift packages and multipacks are excluded from standard-weight groups. Missing groups are omitted.

The public review form requires Cena (`ratings[3]`) and Kvalitet (`ratings[1]`), each 1–5, nickname, `title` and detail. **The source labels `title` as Email**, uses text input and only required validation. The prototype preserves the user-facing Email field and adds email-format validation. Do not map this value into a public review title during Hyvä migration; resolve this source customization with the owner. No consent, eligibility rule or verified-purchase requirement was present in the inspected form, so none was invented. The local form validates only; success clears inputs and explicitly says nothing was submitted/stored/published. Closing unmounts the form. It uses the shared Header/Panel native dialog, not another modal controller.

Original descriptions, specification values, history and why-buy lists now render in the normal document flow. Runtime comparison found no missing original paragraph/list/subheading for any of the four products: `product/phase02/content-verification.json`. Technical attributes are extracted verbatim into `src/data/product/content.json`; original source HTML remains unchanged in `details.json`. The source's additional-information Grafikon field repeats the same rich content and is consolidated into these single visible blocks; Stiker=No is an internal catalog flag, not a new prominent commerce specification. Source metadata/schema remain in existing archives and Magento retains ownership.

Source claim flags remain unresolved, including LBMA supervision/certification wording, safety/return guarantees, ethical/recycled sourcing, company superlatives and ducat typo “4nosi”. Silver description says 999 while its technical list says 999.9; both original texts are preserved and the conflict requires owner reconciliation before production. No new historical or investment claims were introduced. No existing prices, option defaults, quantity rules, buyback calculations, advance block or cart behavior were changed by Phase 02. Earlier uncommitted upper-panel refinements are included in this delivery.

Sections: header-offset anchor navigation → icon specifications → dark description/material illustration → light manufacturer/history and original why-buy list → shared ProductCard alternatives → reviews → selected original FAQ → two shared EditorialArticleCards and preserved additional article links → unchanged global newsletter/footer. Silver omits empty manufacturer history, unrelated gold FAQ/articles and unavailable recommendations. Gold FAQ uses original questions 32/19/20 (appointment, instalments, cards), avoiding duplicate pricing/authenticity paragraphs. Gold editorial links include all six source article destinations; optional gold education is intentionally omitted for silver.

Motion uses scoped GSAP matchMedia/ScrollTrigger: short text entry, photographic curtain and 4% image travel with a modest brightness change. No pinning, continuous animation, numerical interpolation or new 3D dependency. Reduced-motion skips the animated initialization and uses instant anchor/gallery scrolling; cleanup reverts all local triggers. No homepage history, map or 3D import is introduced.

Verification: build/lint/typecheck and 15 behavioral test files pass (final run recorded with delivery). Browser checks cover all eight requested widths, one H1, no page horizontal overflow and no broken images; screenshots and metrics are in `product/phase02/`. Individual desktop/mobile screenshots cover specs, description, manufacturer, alternatives, empty reviews, review drawer and FAQ. No actual populated reviews were available for a truthful screenshot; summary/distribution and incomplete-rating rejection are covered with test-only fixtures. Browser tested native form errors, local success/clearing, Escape/focus return, FAQ single expansion, section active state, related-group switching, correct Quick Buy product, gallery change, stock quantity/total/add/remove, and sticky suppression at newsletter/footer. Reduced-motion guards were code-reviewed; OS reduced-motion and a real mobile keyboard were not emulated by the available browser capability. Device testing remains required before production.

Hyvä migration: render all important HTML server-side with existing canonical URLs/meta/schema; map real Magento product attributes, relationships and paginated approved reviews; resolve email/title source mapping; implement CSRF, eligibility, moderation and server-side validation. Prototype does not send review requests, process payments or place orders. Preserve financial-data provenance and unresolved advance-calendar/minimum/time-window restrictions.
