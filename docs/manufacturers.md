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

## Strict visual redesign — 30 November 2026
Supersedes the original visual implementation above. One static architectural photograph replaces the isolated preview. Eight dedicated gold editorial scenes replace catalog packshots and silver images. Original logos, H9, supporting paragraph, descriptions, and all eight destinations remain unchanged. Country flags describe brand origin. No background crossfade: the approved static alternative preserves the strongest composition.

Cards: 100px ivory logo header, 160px edge-to-edge object-cover photo, compact country/name/description/CTA body. Five columns at 1536px and up; native horizontal gallery includes all eight. GSAP adds a restrained photographic curtain reveal, with existing heading and card stagger, cleanup and reduced-motion bypass. Images lazy-load and are optimized WebP.

Product reference verification: C. Hafner 100g, Argor 100g, Philharmonic 1oz and Britannia use the original local catalog references. Valcambi 10g uses https://valcambi.com/product/minted-bars/ ; Heraeus 100g uses https://www.heraeus-gold.de/gold/ ; Heimerle gold 25×1g UnityBar uses https://heimerle-meule.com/investment/unity-products ; Engelhard uses the APMEX E-logo gold bar reference https://www.apmex.com/product/63942/1-oz-gold-bar-engelhard-e-logo-in-assay-card . These editorial images do not assert local gold stock for silver-only catalog collections. Source logos are unmodified, including their original backgrounds. Generated details are editorial approximations and must not replace original commerce photographs.

Redesign verification: browser screenshots compared to supplied reference at 1920px and 375px. The photographic background is integrated, no separate product preview remains, all eight gold photographs inspected, original logos retained. Layout checks at 1920/1440/1280/1024/768/430/390/375: eight cards, no page overflow. Home/End select and reveal first/last; next disables at the settled end of smooth scrolling. Physical touch-device and OS reduced-motion testing were not performed; native horizontal scroll and reduced-motion code paths retained. Build/lint/typecheck and six behavioral test files pass. Existing lazy 3D chunk size warning remains unrelated.

## Final visual refinement — 2026-11-30
Supersedes the architectural-background design above. Solid Warm Ivory (#F3EDE3), no background photograph, texture, gradient, or background animation. Same 1800px container and responsive gutters as Explore Collections and Bestsellers. Full-width single-flow introduction. Porcelain (#FCFAF7) square cards: 96px logos, 200px photos, 24px names, 13px countries, 15px descriptions/CTAs; equal heights and bottom-aligned CTAs. Paired 48px espresso/gold navigation controls sit above gallery.

All eight original collection URLs and text retained. Rechecked original collection pages: C. Hafner, Argor-Heraeus, Münze Österreich and Royal Mint editorial references match catalog gold products. Valcambi and Heraeus local collections show silver; their retained gold imagery is based on verified manufacturer gold catalogs (see sources above), not local availability. Heimerle references its official UnityBar catalog, not stock. Engelhard's gold image is replaced by anonymous engraving tools/loupe on linen, with no bullion or manufacturer facility assertion; its original silver-catalog description and SEO link remain. No silver product photographs are displayed. Original commerce photographs elsewhere are untouched.

Transparent logo derivatives remove only edge-connected near-white background pixels (RGB minimum 235, channel spread at most 10); colored artwork and proportions remain unchanged. Original files retained. The Münze burgundy field is original artwork and remains. No AI was used on logos. Country flags are locally stored MIT-licensed SVGs from lipis/flag-icons.

Final refinement verification (2026-12-01): desktop and mobile screenshots inspected, all eight photo assets loaded; computed section background rgb(243,237,227). Eight cards and no page overflow at 1920,1440,1280,1024,768,430,390,375px. Home/End keyboard navigation and disabled next state verified at settled end. Build, lint, typecheck and all six behavioral test files pass; existing lazy heritage 3D chunk warning persists. No preceding homepage components changed.
