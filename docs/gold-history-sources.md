# Gold through the ages — sources and implementation

Reviewed 2026-12-01. This educational section follows Manufacturers. Live Gold Market remains disabled. Historic images are generated editorial interpretations, visibly captioned; they are not authenticated artifact photographs or products offered for sale.

## Historical claims and visual references

| Period | Verified basis | Primary source and limitations |
| --- | --- | --- |
| Ancient civilizations | Egyptian gold jewelry had decorative, religious and status associations; hammered gold sheet was used. | [Walters Museum object 57.540](https://art.thewalters.org/object/57.540/) describes an aegis dated ca. 945–715 BCE and its hammered-sheet construction. Our image is an intentionally generic plain collar/beads illustration, **not a reconstruction of 57.540**. No discovery, named artifact or exact object date is claimed. |
| Roman Empire | Augustus aureus, Pergamon, 19 BCE. Gold coinage existed alongside other metals. | [NYU ISAW / BnF I,977](https://isaw.nyu.edu/exhibitions/berthouville/objects/coin-bnc-i-977), [British Museum Money gallery](https://www.britishmuseum.org/sites/default/files/2021-05/Money_Gallery_LPG_2020_Room_68.pdf). Reference has Augustus obverse / Victory and bull reverse. No exclusively-gold Roman economy claim. |
| Middle Ages | Florence began gold minting in 1252; florin shows lily and John the Baptist and circulated for large payments. | [Deutsche Bundesbank, Sign of the lily](https://www.bundesbank.de/en/bundesbank/numismatics/selected-objects/sign-of-the-lily-616530). The specific visual reference dates to **1318/1319**, not 1252; the displayed date identifies the beginning of the coinage. Not a modern investment ducat. |
| Modern era | Modern sovereign introduced in 1817; Britain left the gold standard in 1931. | [Royal Mint Museum](https://www.royalmintmuseum.org.uk/journal/denominations/modern-sovereign/), [Bank of England history](https://www.bankofengland.co.uk/about/history). Museum George III 1817 obverse used as reference. Closed unmarked folio is a staging prop, not an authenticated archival document. |
| Contemporary | Current catalog includes physical gold bars, small bars and coins. | [Original investment-gold category](https://investiciono-zlato.rs/investiciono-zlato.html), existing verified `public/images/products/gold-100g.png` reference. Generated C. Hafner package is an editorial interpretation; original photography remains in commerce components. No returns or future-price claims. |

Museum reference images were inspected for design accuracy. NYU/BnF, Royal Mint Museum and Bundesbank originals are **not redistributed in the repository** and no blanket reuse license is asserted. Walters advertises CC0 but its image endpoint refused download; the ancient scene uses general documented construction rather than claiming an exact reproduction. Generated inscriptions can differ in fine detail: do not treat these scenes as numismatic identification references.

## SEO and claim review

H16 and P29–P30 remain permanently visible in the introduction; P31–P32 remain in the normal-flow closing prose. The original `Cena zlata` anchor and `/cena-zlata` destination are preserved. H8/P20–P22 are not repeated. Original source claims including “neprikosnoveni”, “najsigurnijih”, “najbolje uslove”, and “pruža sigurnost i zaštitu kapitala” remain **pending client factual/legal review**, retained verbatim at the owner's explicit SEO-preservation instruction. They are not verified by the historical references and are not promises added by this implementation.

## Architecture and migration

- `src/data/goldHistory.ts`: five periods, dates, descriptions, three local image variants, alt text, sources and CTA.
- `GoldThroughTheAges` / `HistoricalTimeline` / `HistoricalScene` / `HistoricalImageLayers`: semantic HTML with direct Tailwind utilities.
- `src/animations/goldHistoryScroll.ts`: standalone DOM/GSAP controller, portable to PHTML/Alpine. React only mounts/unmounts it.
- Desktop at least 1024px wide and 720px tall: pin only timeline + scenes, with header clearance and 220vh additional native scroll distance. Five logical stages, reversible scrubbed opacity/transform/masked-heading sequence. Timeline click and Home/End/arrow keys scroll to the same ScrollTrigger positions; no independent active React state, no wheel interception or autoplay.
- Smaller viewports: all five scenes normal flow, sticky horizontal navigation, ScrollTrigger updates active period and scrolls its label into view. Reduced motion also uses normal flow, no pin/entrance/parallax, instant navigation.
- Skip link bypasses story and reaches the original closing paragraphs. Inactive desktop scenes are inert/aria-hidden, without live announcements. matchMedia teardown restores accessibility and layout, removes listeners and observers.
- 15 WebP derivatives, approximately 1.94 MB combined; the browser requests only suitable variants. Images deferred until near section, current/adjacent scenes prepared by controller. No new 3D runtime, no full-history image preload in document head. Whole scene camera motion is restrained to 2.5% scaling.

## Production limitations

React CSR is a prototype, not final SEO rendering. Magento must render all original prose, history, headings and links server-side before animation enhancement. Recheck source licensing and historical illustration fidelity before production. Permanent source claims still need owner review.

## Verification and final refinement

- Browser review at 375, 390, 430, 768, 1024, 1280, 1440 and 1920px: no horizontal document overflow; responsive image variants load. Desktop stage remains below the sticky header; short viewports use normal flow.
- Native desktop scroll traversed 0→1→2→3→4 and reverse 4→3→2→1→0; stage released into closing prose/footer. Click and ArrowRight changed actual scroll position and synchronized the scene. Skip link reached the conclusion.
- Fresh mobile page traversed all five periods automatically with sticky navigation at the header edge. Fixed the matchMedia fallback so mobile works when both desktop and reduced-motion queries are false; refresh/resize recalculates reading positions.
- Reduced-motion branch was exercised in the rendered browser by temporarily forcing **only this controller's media condition** true, then restoring the real query. All five scenes were visible in normal flow with no history pin. This was a branch test, not an operating-system preference test.
- Initial page at scroll zero requests zero history images; loading starts when the section approaches or explicit timeline navigation is requested. Optimized local asset checks passed.
- Automated tests compare the rendered HTML's four permanent paragraphs and H16 against the original SEO inventory, verify preserved links, semantic scene/bypass presence and local WebP budget. Existing commerce/slider/market tests also pass. These checks do not constitute a full production SEO audit.
- User-requested final refinement: introduction macro now belongs to a full-width wrapper and reaches the right viewport edge; closing copy uses a centered 780px reading measure, a serif closing paragraph and catalog CTA. Original prose remains intact. Previously requested manufacturer country-label alignment/font change was already pending and is retained.
- Build, lint and TypeScript checks pass. Vite retains the existing >500KB warning for the separately loaded Trust & Heritage 3D scene; no new 3D dependency was introduced here.

## Mobile cinematic refinement — 2026-12-01

Owner requested a desktop-like mobile experience. At widths below 1024px and heights at least 660px, the same reversible scrubbed timeline now pins a portrait frame for 240vh of native scrolling. Its available height is measured below the header/navigation, photography fades into the text area, and the current label is automatically centered. All five scenes share stable dimensions, with accessible inactive-scene protection and an intact final CTA. Very short/landscape viewports and reduced motion retain normal-flow scenes. No additional imagery or dependency is introduced. This supersedes the earlier mobile-normal-flow default above.
