# Product content preservation — Phase 01

Source: public original product pages captured on 2026-12-03; see `product-detail-audit.md` and `docs/product/*.json`.

| Source content | Preserved location | Phase 01 treatment |
| --- | --- | --- |
| Original product URL, name/H1, parent SKU | `src/data/product/details.json`, shared catalog | Same route, one exact product H1; original parent identifier retained |
| Configurable option SKU, price, availability, empty tiers | Source archive + `modes` | Explicit lager/advance selection, shared cart and Quick Buy; no invented tier discounts |
| Original description HTML | `descriptionHtml` | Retained verbatim in data; lower visual treatment deferred; visible link to original page |
| Specifications, history, why-buy tab HTML | `sections` | Preserved original wording and links in data; not redesigned or substituted |
| Review content / form labels | Full source text, `reviewUrl` | No fake reviews or local submissions; original destination retained |
| Original gallery / alt inventory | Source gallery config + local originals, `images` | Real views only; new descriptive display alt identifies side without inventing markings |
| Metadata / canonical / JSON-LD | Source archives, `metadata` | Document title follows source; no new competing Product/Offer schema; production metadata ownership unchanged |
| Manufacturer, country, weight, purity | Verified shared catalog + archives | Displayed only when known; related weights use real catalog destinations |
| Advance disclaimer and terms anchor | `conditionsHtml` | Original wording/anchor preserved; conflict is separately disclosed, not silently corrected |
| Indicative buyback / gross gram price | Source text + audited fields | Separate from selling total, labeled; absent values omitted |

Original assertions about guarantees, lowest prices, LBMA oversight, ethical sourcing, recycled gold and founding/history claims remain source claims requiring owner review. Archiving these statements is not independent verification. Original typos are not silently rewritten.

Deferred lower content has **not** been approved for deletion. Before final Hyvä release, reconcile every source block, review and anchor against Magento-rendered initial HTML, title/description/canonical, structured data, robots/HTTP behavior and no-JS crawlability. This React prototype uses route-level CSR and environment noindex; it does not replace Magento SEO rendering.

## Phase 02 reconciliation

| Source block/function | Current rendered destination | Verification / integration |
|---|---|---|
| Original description and authenticity/packaging paragraphs | `ProductEditorialDescription`, `#o-proizvodu` | Complete unchanged `descriptionHtml`; original product subheadings retained; no fake macro markings |
| Technical specification list | `ProductTechnicalSpecifications`, `#specifikacije` | Every original label/value preserved in semantic `dl`; four primary icons; no guessed dimensions/fine weight |
| Istorija | `ProductManufacturerStory`, `#proizvodjac` | Full original history and headings; original logo and exact collection URL; omitted only when source empty |
| Zašto kupiti | Connected lower manufacturer reading area | All seven original list items retained; source claims still flagged |
| Additional-information Grafikon | Same single visible description/spec/history blocks | Responsive/source repetitions consolidated, not duplicated; internal Stiker flag not a new product feature |
| Manufacturer/weight alternatives | `ProductRecommendations`, `#povezani-proizvodi` | Canonical catalog matching; standard/gift/multipack separation; authentic photos, dated prices, saved/compare state, shared Quick Buy; configure before add |
| Review list | `ProductReviews`, `#recenzije` | Four source endpoints empty; honest empty state; reusable real-data type, valid-only summary and load-more support |
| Review form | `ProductReviewDrawer`, App/Header shared `review` overlay | Source Cena/Kvalitet/name/Email/comment fields; client validation only; clear-on-close/success; original `title`/Email mismatch documented |
| Product-related source article titles/URLs | `#product-articles` on gold pages | Two existing editorial cards; remaining four exact source destinations as readable links; no invented dates |
| Original payment/visit FAQ | Existing `FaqAccordion`, `#product-faq` | Complete source answers 32/19/20; single expanded state; all answers present in HTML |
| Newsletter/global footer | Existing App-level component | No duplicate section, same original links and local-only submission |
| Upper gallery/purchase/cart/pricing | Existing Phase 01 components | Preserved; bottom sticky hides at newsletter/footer and shared overlays |

`product/phase02/content-verification.json` records rendered paragraph preservation across all four audited routes. This resolves the Phase 01 **visual lower-content deferral**; it does not certify production SEO. Initial server HTML/no-JS crawlability, canonical/HTTP/meta/schema and complete Magento link parity still need migration/release verification.

## Owner visual correction — 2026-12-03

Removed the visible snapshot date from the main purchase panel at the owner’s explicit request; underlying dated catalog provenance is unchanged. Delivery wording now reads “Cena proizvoda ne obuhvata dostavu.” Weight links retain their original URLs and use distinct selected controls. Advance terms retain the complete original HTML and link within a restyled native disclosure. Removed the rejected duplicate reverse-packaging illustration from the description; complete source description remains visible in a text-led editorial section. Purchase limits and validation remain unchanged; the implementation-specific cap caption is no longer shown below the disclosures.
