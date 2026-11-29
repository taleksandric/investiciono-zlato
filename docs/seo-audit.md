# SEO preservation audit — Zlatni Standard homepage

Date: 2026-11-29. Read-only source: https://investiciono-zlato.rs/. Scope: public homepage, its rendered DOM and linked destinations as exposed there. Production was not modified.

## Evidence and coverage

- [Verbatim content and inventory](homepage-original-content.md): every observed H1/H2/H3, all 38 main paragraph occurrences including empty/UI paragraphs, all 130 anchor occurrences (not just unique destinations), all 44 image alt attributes, metadata, canonical and JSON-LD, full rendered body text.
- [Machine-readable source](seo/homepage-inventory.json): exact paragraph HTML preserves inline anchors/emphasis, heading HTML, text and inventory IDs; includes hidden/mobile main text. Counts are a dated observation, not permanent site totals.
- [Migration mapping](homepage-content-mapping.md): all original content groups mapped to CMS blocks, product/category data, PHTML or metadata configuration with deferred/review status.
- DOM inspection identified desktop `.show-text` and `.show-text-mobile` duplication. Capture includes navigation, footer and utility content, not only visually prominent sections.

This is not a full domain crawl, backlink/ranking audit, Search Console export or proof of Google indexation. Raw initial HTTP HTML, HTTP headers/robots.txt/sitemap, canonical response status and JavaScript-disabled rendering have not been independently verified. A direct HTTP retrieval used in prior catalog work received 403; this audit used the public browser DOM. Do not equate rendered DOM presence with server-rendered indexability. Dynamic price/product/blog values may change after capture. No claim of a complete Magento CMS/database export is made.

## Existing SEO configuration

- Title: **Investiciono zlato Srbija: Prodaja zlatnih poluga i dukata**.
- Description: **Kupite sertifikovano investiciono zlato (LBMA) po najpovoljnijim cenama. Zlatne poluge i dukati Franc Jozef bez PDV-a. Sigurna isporuka u centru Beograda.**
- Canonical: **https://investiciono-zlato.rs/**.
- Robots observed: **INDEX,FOLLOW**.
- One primary H1: **Investiciono zlato i srebro vrhunskog kvaliteta**. The office announcement H2 precedes it in the source; product/category/blog H3s and utility headings are listed individually in the archive.
- One observed JSON-LD WebPage object. Its URL is `/home` while canonical is `/`; its WebSite and publisher names are `Default Store View`; schema name differs from the current title. Preserve the evidence and obtain SEO-owner review of proposed corrections. Do not silently replace Magento schema or publish duplicate schema from React.
- OG/Twitter preserve silver references and a shared image. All exact attributes are archived.

## Duplication versus unique content

- P4=P9, P5=P10, P6=P11: exact desktop/mobile repetitions in the intro/banner area, not three additional topics or separate claims. `.show-text-mobile` is responsive duplication, not demonstrated carousel cloning. Source occurrence IDs are retained. Proposed final consolidation is one responsive semantic copy, subject to SEO-owner sign-off.
- P8/P13 `/ RSD` repeat an incomplete promotional price placeholder. Do not fill with invented figures.
- P15–P18 and P34 are empty/whitespace layout paragraphs, not lost prose. P1 is registration UI. P3/P14/P20/P33 are introductory labels, not necessarily semantic headings.
- Same product destination through image, title and “Detaljnije”, and repeated navigation/footer anchors are normal distinct UI placements. Do not remove them merely because URLs repeat.
- Different category descriptions, budget landing pages, manufacturer anchors, blog excerpts and the two promotional packs are intentional unique content and must not be deduplicated as slider noise.

## Manual review flags — original wording retained

- P4/P9: “najpouzdanijem”, protection/stability assurances.
- P5/P10 and meta description/P23: product-wide LBMA certification/Good Delivery scope, recycled-material coverage, legal/ethical/environmental absolutes. Verify applicability with business documentation.
- P21/P22: absolute comparisons, “ne gubi vrednost”, guaranteed long-term growth and “najsigurnijem ulaganju”; preserve source, do not endorse or automatically rewrite.
- P25, P29–P32: safety/stability language, strongest-value claims and retail prices said to fully follow global gold value. Review distinction between spot and retail pricing.
- H1/P2 announcement: new offices and legal guarantees may be time-sensitive. P27's 1,100-year manufacturer history and metadata tax claims need owner verification before modification.
- H8 typo “invsesticiono” remains archived. Any spelling correction is an explicit editorial proposal.
- Image inventory exposes `LBMA""`, gift imagery labeled “Royal Mint”, generic “Zlatni čovek”, and empty/missing alts. Review decorative versus meaningful images; no silent bulk replacement of alts.

## Prototype gaps and approved changes in this task

- Restore exact existing H1 in a visible compact intro after the hero. Restore safe factual original P6 verbatim there. Hero slide headlines become H2s. Original financial/certification paragraphs remain archived and mapped pending manual review; none are rewritten into alternative claims.
- Add explicit `noindex, nofollow` to the design prototype to prevent it competing with production if hosted. Production metadata/canonical/schema remain Magento-owned and unchanged. Prototype title/description remain clearly prototype values; do not mistake them for an approved production metadata replacement.
- Current curated bestseller selection differs from live homepage's 1g, 5g, 10×1g and 20g links. Current collection H2/descriptions and Trust copy do not preserve all original prose. These are tracked gaps, not approved removals.
- Original educational/manufacturer/budget/blog/location/footer blocks are not yet implemented in the prototype. Mapping is mandatory before further sections; production migration cannot be called SEO-complete until all rows are resolved.

## Magento Hyvä release requirements

Keep existing routes, canonical ownership, CMS/category/product metadata, structured-data extensions and internal destinations. Render the approved H1, prose and anchors in the initial PHTML/CMS HTML. React is only a client-rendered visual prototype: its empty `#root` response is not a crawlability solution. Do not deploy it as the storefront. Animations must progressively enhance content, not determine whether critical text exists. Validate one H1, logical H2/H3, complete source-content/link mapping, HTTP status/canonicals, raw server response, no-JS rendering, structured-data consistency and production robots before release. Remove prototype noindex only in the properly reviewed production environment, never by copying this build wholesale.

## Validation of this change

Build, ESLint, TypeScript and all five existing test suites passed. Browser DOM checks at 1920, 1440, 1280, 1024, 768, 430, 390 and 375 px found exactly one H1 with the preserved wording, no page horizontal overflow and prototype `noindex, nofollow`. Intro has no animation gating. Existing deferred Three.js bundle retains its >500 kB build warning. Production source/indexation and final Magento server-rendered output remain unverified and are not claimed as complete.
