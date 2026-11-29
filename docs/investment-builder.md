# Interactive Investment Builder

Implemented after Bestsellers. Components: InvestmentBuilder, BudgetSelector, PurchasePreferenceSelector, InvestmentVisualization, InvestmentResults, InvestmentSummary and CustomizeInvestmentDrawer. App owns one plan and the existing cart. Quick Buy/customization/cart share the existing native modal and focus lifecycle.

## Catalog and arithmetic

Shared src/data/products.ts snapshot, 29 November 2026. Original catalog images remain unchanged. C. Hafner 1 g (15,479 RSD), 10 g (134,848 RSD) and 100 g (1,304,448 RSD) have verified weight, 999.9 purity, manufacturer and available lager option. Source URLs are in each product record. 1 g source rechecked at https://investiciono-zlato.rs/zlatna-poluga-1g.html; 10/100 g sources previously verified for Bestsellers. Ducats are excluded because ordering was unavailable; silver and incomplete products are excluded. No numeric inventory is inferred. A disclosed 99-per-product prototype cap bounds interaction; it is not stock. Advance-payment prices are not quantity tiers.

Price arithmetic rounds unit prices to integer minor RSD units before multiplying. Fine weight uses supplied verified fineGoldGrams or grams × purity. Delivery/other unknown charges are excluded explicitly. All numbers are snapshot calculations, not live offers.

## Algorithm

Portable investmentCalculator.mjs uses deterministic bounded beam search (224 best plus 32 cheapest retained states per product, at most 100 quantity options). Every candidate is tested against exact minor-unit budget with applicable full-line tiers. Approximate suggestions, not a guarantee of global optimality. Maximum objective is pure-gold weight. Balanced adds up to 10% score for denomination diversity, measured by the share outside the dominant denomination. Flexible weights smaller pieces by 1 + .25/(1+grams/10), penalizes units beyond 30 by divisor 1 + .005*(units-30), and caps <=1g products at 12 for practical composition. Catalog order and ties are deterministic. Small verified catalog keeps computation bounded; benchmark and consider a worker if migrated catalog grows materially.

RSD works without a market API. EUR uses the existing convertToRsd service contract and only NBS rates within validFrom/validUntil. No authorized rate adapter exists, so EUR is disabled. Magento should supply server-validated dated official middle rates and current authorized selling prices/stock, without private credentials in browser code.

Manual selections survive budget/preferences and modal changes; overspending disables add and shows a warning. Restore returns to automatic recommendations for current inputs. Add-all revalidates selected products, current price and merged cart quantities, validates incremental tiered cost and performs one cart replacement; any failure adds nothing. An 800 ms submission guard blocks duplicate activation. No real orders.

## Motion and visual composition

GSAP existing masked heading/copy/scene entrance, stable empty showroom background, 500 ms product opacity/vertical movement, 300 ms row collapse/reveal, restrained preference color transitions. Totals update immediately without fictitious count-up values. Global reduced-motion rules and GSAP cleanup apply. Original package photographs are framed using CSS crops of exterior whitespace; markings/pixels are unchanged. Three pedestals represent selected denominations with exact quantity labels; no hundreds of repeated objects.

## SEO

Original “Kako najbolje investirati u zlato?” and “Proverite koje su trenutno najbolje ponude za investiciju.” retained with original 1.000/5.000 evra landing links. Existing H1 and approved sections unchanged.

## Verification

Build, TypeScript, ESLint and six Node test files pass. Added calculator fixtures cover Serbian parsing, invalid/huge inputs, weights/fineness, exclusions, deterministic combinations, all preferences, exact totals/remaining/average, stock/tiers, atomic merge, changed prices and valid/expired/missing official-rate contracts. Synthetic fixtures are test-only and never imported into the UI.

Browser checks: 375, 390, 430, 768, 1024, 1280, 1440, 1920 px, no document horizontal overflow. Visually reviewed desktop controls/showroom and 375 px controls/390 px drawer; independently scrolling drawer retains totals and add CTA. Tested over-budget rejection, manual removal, Quick Buy return preserving selection, batch cart addition (7 × 10g = 943,936 RSD), native Escape, keyboard focus wrap, below-minimum disabled add, 12 rapid keyboard slider increments with synchronized amount and no console errors. Reduced-motion implementation inspected via global CSS and GSAP branch; OS preference was not changed in this run.

Remaining limitations: only three eligible verified denominations in current snapshot, no authorized NBS adapter, no current-stock commerce API, no production checkout. Existing lazy Three.js heritage chunk retains Vite's >500 kB warning; no new dependency added by builder.

## Visual refinement — compact configurator

Replaced the generated showroom/pedestal composition with an integrated authentic-photo gallery in the porcelain results panel. The historical showroom asset remains unused; it is not loaded. Controls and results now align 40/60 with a restrained espresso background treatment. Four presets share a row; compact preference tabs show only the selected explanation. An unavailable EUR selector is hidden, with details available under “O iznosu i valuti”; the conversion architecture is unchanged.

Gallery items fade/collapse with selection changes, list rows retain enter/exit transitions, values receive a brief opacity transition without intermediate fabricated numbers. Primary cost/fine-weight typography is distinct from secondary metrics. Purchase action is dominant; customization is an underlined secondary action. Mobile actions stack for full-width purchase access. Original SEO guidance and both links follow the functional layout. Existing calculation engine, hook, cart and Quick Buy behavior are unchanged.

Refinement QA: reviewed actual desktop (1440×1000) and mobile (390×900) screenshots, including customization drawer and purchase actions. No horizontal document overflow at 375/390/430/768/1024/1280/1440/1920. Verified preset and preference update, gallery Quick Buy → customization → existing cart; 2 × 1g + 22 × 10g gives 2,997,614 RSD consistently in results and cart. Build, lint, TypeScript and all six existing test files pass. Existing lazy heritage chunk warning remains unchanged.

## Product hierarchy refinement

InvestmentProductCard now combines original photography, quantity, manufacturer, name, weight, unit and line prices, and Quick Buy. Replaced the separate gallery/list entirely; its former component is unused. Known 1/10/100 g assets have CSS frames cropping only external image whitespace at original aspect ratio, with 200 px visible package height. Other images use uncropped object-contain fallback. One product uses horizontal desktop composition, two/three equal columns, four+ a wrapping two-column grid. No catalog or calculation changes.

Layers/Scale/Coins preference icons are 34px, with descriptions and check indicators. Larger functional type and an espresso summary containing Wallet/Scale icons establish hierarchy; the 56px Warm Sand primary CTA is inside this summary. GSAP layout-offset animation repositions retained cards and fades new ones; inert aria-hidden outgoing DOM clones fade out in 180ms, never enter calculation or interaction state. Quantity/metric opacity transitions show only final actual values. Reduced motion disables them.

QA: actual rendered 1/2/3 product scenarios reviewed; four-card rendering reviewed in a temporary isolated visual fixture using existing catalog records, explicitly non-purchasable (the live calculator has only three eligible products). Fixture removed after review; availability never altered. Small 15,479 RSD single-product budget and 3,000,000 RSD balanced allocation inspected. Quick Buy → customization → shared cart preserved: 4×1g + 1×100g + 12×10g = 2,984,540 RSD.

All three priorities were exercised at 3,000,000 RSD with distinct correct totals. Desktop/mobile screenshots reviewed; document widths 375/390/430/768/1024/1280/1440/1920 show no horizontal overflow. Build, lint, TypeScript and six test files pass. Existing lazy heritage chunk warning remains; no new dependencies. Engine and shared plan hook unchanged.
