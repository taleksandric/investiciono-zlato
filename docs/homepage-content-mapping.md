# Homepage content preservation map

Source IDs: [original content archive](homepage-original-content.md), captured 2026-11-29. This is a migration plan, not permission to remove/rewrite content. Original text remains archived even where a new section is deferred. No production pages were modified.

| Source IDs / content | Destination / Magento owner | Current status and action |
|---|---|---|
| H2 (the source H1), P3–P6 | Explore Collections introduction after hero; homepage CMS static block | Owner approved moving the exact H1 and P6 into Explore Collections on 2026-11-30, replacing its marketing heading/paragraph and removing the separate introduction to avoid duplication. P3/P4/P5 retained in archive, pending manual financial/certification review before integration. No substitute copy is approved. |
| P9–P11 | Same intro | Exact duplicates of P4–P6 in `.show-text-mobile`. Keep one semantic version responsive in final template; source occurrences remain archived. Confirm consolidation with SEO owner before production. |
| H1 (source H2), P2; office map | Locations / Contact CMS block | Preserve announcement and business information; opening-news freshness and guarantees need review. StoreLocator now implements verified contact information after Investment Journal; original opening announcement remains archived pending freshness/claims review. See docs/store-locator.md. |
| P7–P8, P12–P13; SmartPack 10×1g / 10×2g contact links | Relevant catalog promotion block | Preserve distinct products/promotions; `/ RSD` is an incomplete price field, not a price to invent. Verify whether promotions remain active. |
| H3–H7; original 1g, 5g, 10×1g, 20g product anchors | Bestsellers; Magento product collection | Prototype currently curates 100g, 10g and two ducats. It is not equivalent to the original bestseller selection. Original links retained in archive; restore verified original collection or obtain explicit merchandising/SEO approval. Do not silently replace current approved UI/data in this audit. |
| Budget text, P19; /najbolja-investicija-do-1000-eur and /najbolja-investicija-do-5000-eur | Investment Calculator / budget guidance | Integrated in InvestmentBuilder: original heading and P19 retained verbatim; both URLs and anchors retained. Calculator supplements them. |
| H8, P20–P22 | WhyInvestInGold after Investment Builder | Integrated verbatim, including original spelling, with absolute financial claims flagged in documentation (visible note removed at owner request). See docs/why-invest-in-gold.md. |
| H9; eight /brend/ links | Manufacturers; CMS block linking current manufacturer URLs | Integrated in Manufacturers after WhyInvestInGold: original H9 wording and all eight L76–L83 destinations retained as real anchors. No founding dates or certification claims added. See docs/manufacturers.md. |
| H10–H15, P23–P28 | Explore Collections | Five destinations already present. New descriptions and section H2 differ from original; archive all originals and require explicit copy approval or integrate original text during refinement. P23/P25 contain certification/safety claims needing review. |
| P5, origin/purity/ethical sourcing claims, LBMA/fineness/origin image alts | Trust & Heritage | Existing model/copy covers only a C. Hafner product. Preserve broader topical coverage for future CMS integration; verify scope of LBMA and recycling claims. |
| H16, P29–P32; inline Cena zlata link | Gold price/store-of-value educational editorial block | Integrated: H16/P29–P30 in the permanent GoldThroughTheAges introduction; P31–P32 in permanent closing prose. Original /cena-zlata anchor retained. Source absolute claims remain pending client review; see docs/gold-history-sources.md. |
| H17–H20, P33–P38; blog index and article anchors | Investment Journal; Magento blog data | Integrated in InvestmentJournal: H17–H20/P35–P38 titles, excerpts and URLs preserved verbatim. Three visual cards plus fourth related article. Owner-requested new introduction replaces P33 presentation; original remains archived. P34 is blank. Existing Magento blog owns future updates. |
| Navigation hierarchy, silver links, FAQ, wholesale, press, legal/account links | Shared Magento header/footer templates | Preserve all inventory anchors and hierarchy, including links absent from the prototype footer. Utility URLs may contain a dynamic login referer; preserve Magento generation, not a hardcoded session representation. |
| Addresses, phones, email, social links, newsletter and consent | Locations / Contact and Magento footer | Deferred content is not removal approval. Retain legal links and existing functional ownership. |
| H21 “Postavite pitanje ili zahtev” | Existing contact/chat UI | Utility heading, not an editorial section; preserve function through the corresponding Magento integration. |
| Meta/title/canonical/OG/Twitter/JSON-LD | Existing Magento SEO configuration/extensions | Archive verbatim; do not transplant production robots/canonical/schema into an indexable prototype. Flag inconsistent schema separately. |

## Gold First decisions needing explicit approval

1. The original H1 includes **srebro**. It is retained exactly despite gold-first campaigns; do not narrow it to gold without SEO-owner approval.
2. Preserve all silver navigation/footer links and silver-related metadata coverage. Gold-only Bestsellers does not authorize removing them.
3. Marketing hero text complements the H1; every slide is now an H2, not a separate primary heading.
4. New collection/Trust/Bestsellers copy is not evidence that original SEO prose has migrated. The unresolved rows above are release blockers for a complete production migration.

## Integration acceptance checklist

For each future block: reference source IDs → preserve approved wording/inline anchors → record proposed edits for approval → use readable editorial width and natural spacing → render CMS/PHTML text server-side without dependence on animation/interaction → verify headings and resolved links → compare raw response HTML and metadata with the approved source snapshot. Do not hide SEO prose in accordions solely to accommodate the design. No generic bottom-of-page text dump.

## Private client service addition — 2026-12-01
New owner-supplied marketing section follows GoldThroughTheAges, with verified `/contact` and `/pravila-privatnosti` links and phone/branch data. It does not replace H1/P2 office announcement, H21 contact utility, deferred footer contacts or existing wholesale copy/links. No earlier SEO paragraphs changed. Consultation requests are a proposed frontend-only demonstration, requiring approval and future Magento integration; see `private-client-service.md`.

## FAQ addition — 2026-12-01
FrequentlyAskedQuestions follows StoreLocator. Original `/najcesce-postavljana-pitanja-faq` Q28/32/13/15, Q2/10, Q19/20/21/30 and Q4/23/16 are integrated verbatim in four homepage categories; complete answer HTML and links are preserved. All 39 source questions and original structured data are archived in docs/faq. A visible full-FAQ link retains access to the remainder. Existing FAQ URL and Magento schema ownership are unchanged; archived items are not approved deletions. Certification scope and Belgrade-only pickup wording require client review. New owner-provided introduction complements original FAQ content.

### Newsletter and footer — 2026-12-01
Owner's cinematic newsletter copy replaces the original newsletter marketing introduction. Original footer product/company/legal/social/contact destinations are represented in `src/data/footer.ts` and `NewsletterFooter`; branch data is shared with StoreLocator. Original Google Maps anchor remains archived while the locator supplies verified directions. Original newsletter POST action is intentionally inactive in this frontend prototype. See `docs/newsletter-footer.md`; production SEO reconciliation remains required.
