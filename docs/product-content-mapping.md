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
