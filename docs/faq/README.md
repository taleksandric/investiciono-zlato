# FAQ provenance and migration — 2026-12-01

Source: https://investiciono-zlato.rs/najcesce-postavljana-pitanja-faq. All 39 original questions and answer HTML are archived in original-questions.json. Homepage selection preserves question wording and complete answer paragraphs, emphasis and links; numbering is retained as sourceNumber rather than displayed. Whitespace normalized; relative /contact links resolve to the original live site.

Homepage categories: Kupovina Q28/32/13/15; Autentičnost Q2/10; Plaćanje i dostava Q19/20/21/30; Otkup Q4/23/16. All other questions remain on the linked original FAQ page and in the archive; no deletion or route change is approved. The reference-image questions are illustrative, not a replacement for verified company copy. No invented minimum order, delivery fee, card acceptance, buyback price or investment guarantee was added.

## Client review before production
- Q2 broadly claims all products meet LBMA Good Delivery and 999.9. Verify product/refinery scope against actual bars versus coins; this is preserved source wording, not newly certified by this redesign.
- Q28/30 mention collection only in Belgrade, whereas the current contact page lists three offices. Confirm pickup/delivery coverage; do not extend those policies to Novi Sad/Niš without approval.
- Q32 requires appointments and contains absolute discretion wording; verify current operational policy.
- Q13/15 comparative price/liquidity statements and Q4 buyback procedure are original company statements, not independently verified financial advice or real-time offers.
- Archived Q7 promises a future XRF service; Q8/Q25 contain 2020 information. Q29 cash threshold, Q34 blister/Good Delivery claims, Q35 absolute privacy claims and Q36 lending returns need specialist/client review. These were not promoted into the new homepage selection.
- No source answer establishes a universal minimum purchase or simple bar-versus-ducat comparison without additional editing. These screenshot questions were not invented.

## Structured data
The fetched source contains FAQPage structured data. Preserve Magento's schema ownership and existing SEO extensions; do not inject a second FAQPage into the React prototype. At migration, generate at most one FAQPage from the exact questions/answers actually exposed by the CMS accordion, reconcile with existing schema and validate. Do not include archived or inaccessible Q&A in homepage schema. Google FAQ rich results are not promised. Original schema is archived alongside the question inventory.

## Interaction and architecture
New FAQ follows StoreLocator, with a centered single-column 1050px accordion. All 13 complete answers render in semantic HTML; no fetch-on-click. Category groups remain mounted, with native hidden on inactive groups. Native buttons provide aria-controls/aria-expanded; closed answers are inert and aria-hidden, and CSS grid animates natural height without guessed pixel ceilings. Rapid reversals are CSS-interruptible. Only one answer is open; category change resets to its first question. No programmatic scrolling or pinning. Category exit/entrance uses cancelable Web Animations, section entrance uses the existing GSAP approach; reduced motion disables transitions. No new dependencies or images.

For Hyvä, render all content server-side in PHTML/CMS, preserve live URL links, and transfer selected category/open ID to Alpine. React CSR is not a production SEO strategy. Existing original site pages and earlier homepage sections remain untouched.

## Verification
Build, lint, TypeScript and all 11 Node test files pass. FAQ tests compare all selected complete answers/questions to the archived originals, verify category coverage, unique IDs, no active HTML payloads, rendered answers without animation initialization, one expanded answer and inert closed panels. Browser testing exercised Enter activation, repeated expand/collapse, one-open behavior, all four categories, rapid category changes and correct final state. Desktop 1440 and mobile 390 were visually reviewed; overflow measurements passed at 375/390/430/768/1024/1440/1920. Reduced motion is implemented in GSAP, WAAPI and Tailwind variants, but OS-level browser emulation was not exercised. Existing Vite chunk-size warnings remain; FAQ adds no dependency or image request. No claim of completed production SEO migration is made.
