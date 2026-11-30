# Houses of Gold — 30 November 2026

## Implementation
Manufacturers follows WhyInvestInGold. No prior approved layout is changed by this section, and Live Gold Market remains disabled. The working tree also contains owner-requested presentation/copy changes from the preceding messages; these are preserved in this delivery.

H9 “Provereni brendovi investicionog zlata” is retained verbatim. All eight original L76–L83 /brend/ anchors were checked on the live homepage and their collection pages fetched successfully. Four or five cards show on large desktop, three on tablet, and a partial next card on mobile. Real anchor links remain present independent of selected state.

The original brand section had no descriptive paragraphs beyond its heading and manufacturer names. The supplied new supporting paragraph complements it. Category pages repeat a general LBMA/ethical-sourcing description; it is not repurposed here as verified individual manufacturer certification. No founding dates, years, production volumes, leadership or certification claims are added.

## Facts and sources
- All names, logos, URLs and displayed catalog products: https://investiciono-zlato.rs/ and the eight linked /brend/ collections. Argor product packaging also states Switzerland.
- Argor-Heraeus, Swiss base and bullion formats: https://www.argor-heraeus.com/en/about/locations/ and official 2025 cast/minted bars brochure discovered during review.
- C. Hafner, Wimsheim/Germany: https://www.c-hafner.de/fileadmin/user_upload/pdf/zertifikate/9001_E.pdf (used only for address, no certificate claim displayed).
- Münze Österreich, Austria and coin types: https://www.muenzeoesterreich.at/ and the local manufacturer collection.
- Valcambi, Balerna/Switzerland and cast/minted bars: https://valcambi.com/about-us/profile/ and https://valcambi.com/contact/. Local collection currently shows silver CombiBar; photographed metal is not relabeled as gold.
- The Royal Mint, UK/Wales and bullion: https://www.royalmint.com/invest/secure-storage/vaulting-faqs/ and original Britannia catalog products.
- Heraeus, Germany and gold/silver bars: https://www.heraeus-precious-metals.com/de/company/press-and-news/heraeus-precious-metals-er-ffnet-ersten-goldstore-in-hanau-/. Local collection currently shows a silver bar.
- Heimerle + Meule, Pforzheim/Germany and investment formats: https://heimerle-meule.com/ and https://heimerle-meule.com/investment/unity-products. Local collection is currently empty; preserve link rather than invent stock. Official product photograph requires client clearance before public production use.
- Engelhard, US heritage: BASF Factbook 2012, https://www.basf.com/dam/jcr%3A296b39a2-4cad-38b1-bebf-df52578001d7/basf/www/global/documents/en/investor-relations/calendar-and-publications/Factbook/BASF_Factbook_2012.pdf. Local catalog confirms the photographed 10 oz silver bar. Country describes brand origin, not an assertion about this individual bar’s production site.

## Interaction, motion and portability
No carousel dependency or autoplay. Native touch scrolling with scroll snap; arrow buttons move one item and disable at boundaries. Gallery keyboard arrows/Home/End select and reveal a manufacturer. Hover, keyboard focus and explicit logo selection update a shared decorative photograph with 500 ms opacity transition. Descriptions and collection anchors are always present. Selected state does not change dimensions. Offscreen photographs use native lazy loading; featured images mount only after selection.

GSAP text-mask entrance, paragraph fade and restrained card stagger clean up via context.revert(). Reduced motion bypasses entrance and disables image transforms/transitions; navigation is instant. Framework-independent scroll helpers are in src/utils/manufacturerGallery.ts, DOM animation in src/animations/manufacturers.ts. Magento migration should render all headings, descriptions and eight anchors in CMS/PHTML before Alpine initialization.

## Verification
- DOM layout checks at 375, 390, 430, 768, 1024, 1280, 1440 and 1920 px: eight entries, real /brend/ links, no horizontal page overflow. Desktop and mobile rendered compositions inspected.
- Explicit selection updates aria-pressed and the featured visual. Home/End select first/last, scroll to the correct edge and disable the corresponding navigation control. Next button scrolls one card. Native horizontal browser scrolling at 390 px moves to the adjacent card; physical-device touch testing was not performed.
- Fixed pointer-enter events overriding keyboard selection during scrolling: active preview now responds to actual mouse movement, focus and deliberate click.
- Build, lint, typecheck and all six existing behavioral test files pass. Existing lazy heritage 3D chunk warning persists. Reduced-motion bypass/cleanup reviewed in code, not via OS preference switching.

During repeated breakpoint changes with hot reload, GSAP reported a trigger-list refresh race in the preceding editorial reveal. Its one-time playback now uses explicit play/none toggle actions rather than deleting triggers during refresh; visual timing is unchanged and context cleanup still removes them on unmount. The same initialization pattern is used for this section.
