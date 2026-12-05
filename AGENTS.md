# Zlatni Standard — permanent project requirements

This is a React/Vite/TypeScript interactive frontend design prototype, later manually migrated to Magento 2 Hyvä. Do not introduce a production React storefront, GraphQL, databases, payment handling, real authentication, or commerce APIs.

## Scope and architecture
- Initial phase: foundation, header, desktop mega menu, hierarchical mobile navigation, search, account entry, local mini-cart, cinematic editorial hero slider, independent trust bar, and beginning of the next light section only. Expand later sections only when requested.
- Use Tailwind utilities directly in semantic JSX; explicit class names. Custom CSS only for tokens, fonts and cinematic effects. No component frameworks, CSS-in-JS, or heavy carousel dependency.
- Keep components individually understandable. Store content in src/data. Framework-independent behavior belongs in src/utils or src/animations. Minimize React-specific abstraction for PHTML/Alpine migration.
- Use local mock commerce data, label demonstration behavior, and never submit orders from the prototype.

## Brand and art direction
- The Private Vault / B1 Cinematic Gold: warm espresso architecture, realistic metals, marble, restrained lighting, strong editorial typography, quiet luxury. No casino styling, particles, glossy gradient buttons/headings, dashboard cards, generic stock images, or excessive zoom.
- Preserve the authentic existing logo file unchanged. Do not recreate branding with text or generated artwork.
- Original site UI font is Josefin Sans (the old CSS misleadingly aliases it BrandonGrotesque). Keep original regular/medium files for functional UI. One secondary editorial family: Cormorant Garamond.
- Palette: Vault #191512, Espresso #352A23, Muted Gold #AD8A4D, Warm Sand #C9B69A, Warm Ivory #F3EDE3, Porcelain #FCFAF7. Preserve original logo gold artwork.
- Save essential original and generated assets locally; no essential hotlinks. Keep source attribution and prompts in docs/assets.md.
- Reference actual catalog products. Do not invent brands, serial numbers, certification marks, discounts, or investment guarantees. Generated editorial assets are interpretations; product detail photography remains original.

## Slider
- Reusable CinematicHeroSlider with separate configuration supporting ID, eyebrow, heading, description, primary/secondary CTA, desktop/mobile images, optional videos, posters, navigation label, duration, text positioning and overlay settings.
- Four initial purposes: investment gold, investment silver, ducats, first investment. Dedicated desktop and portrait images for each.
- Use real HTML copy. Consistent dimensions, header and independent trust bar. Subtle crossfade, small background scale and text reveal; never horizontal carousel animation.
- 10–12 second autoplay; pause on hover, focus, interaction, dialogs, hidden document, manual pause and reduced motion. Manual navigation stays paused until play is requested. Support previous/next, names, count, progress, keyboard and swipe.
- First image high priority. Defer unseen images; only active viewport-appropriate video may mount. Muted/playsInline, poster underneath, no audio, respect reduced motion.

## Navigation, accessibility and verification
- Preserve every original category/weight hierarchy and secondary informational link in src/data/navigation.ts. Silver currently has one category, not invented subcategories.
- Verified original destinations are external links; do not invent local checkout or category routes.
- Native dialog focus containment, Escape, focus restoration, scroll lock; keyboard-accessible menus, labeled icon buttons, visible focus, adequate touch targets, no horizontal overflow.
- Verify widths 1920,1440,1280,1024,768,430,390,375 and relevant interactions. Run build, typecheck and behavioral tests before committing. Do not claim unperformed checks.
- Work on main for the initial implementation, preserve existing work, never force-push. Exclude secrets, node_modules, build outputs and temporary files. Include lockfile, docs and generated assets. Only report remote delivery after verifying the remote commit.

## Refined editorial direction and motion
- Compose products as naturally grounded showroom objects, roughly 35–45% of desktop width and 45–65% of height, with generous negative space. Use layered espresso stone, travertine and brushed bronze; believable contact shadows and reflections. Keep all packaging inside the viewport. No unrelated watches or oversized packshots.
- Dedicated mobile compositions must preserve product framing and readable HTML copy. Use one cohesive, readable count/progress/name/control navigation row and generous separation from the independent trust bar.
- Motion is required: GSAP masked individual headline lines, coordinated eyebrow/description/CTA entrance, chrome/trust last, restrained scene crossfade and slow whole-scene camera movement. ScrollTrigger parallax stays subtle and never hijacks scrolling. Keep DOM animation helpers portable in src/animations, clean them up, and disable motion for reduced-motion users.
- Keep the authentic logo compact and proportional. Transition transparent hero header to solid sticky espresso.
- Mega menu reserves about 30% for editorial imagery, changes preview on category hover/focus, distinguishes weights from collections, and preserves all destinations. Use opening reveal/column stagger, restrained link feedback, backdrop dimming and autoplay suspension.
- Empty cart prioritizes factual status, small editorial feature, authentic product recommendations, snapshot prices, add controls and catalog links. Populated cart includes unit prices, quantities, removal, subtotal and local demo review/checkout. No real checkout or order submission.
- Drawer and backdrop animate independently; preserve native focus containment, restoration, Escape and scroll lock. Run lint as well as build, type checks and behavioral tests before commits.

## Gold-first homepage and financial data (permanent)
- Homepage campaigns and market section focus on investment gold; preserve silver navigation and catalog hierarchy.
- Never present fabricated financial data as real: no invented spot prices, market history, live updates, percentages or update times in real mode. Missing real values remain unavailable. A user-approved separate demonstration chart may use fixed illustrative index datasets, always labeled “Ilustrativni prikaz — nije stvarna istorija cena”, without currency or any connection to the actual spot quote. Never import demo data into market services.
- Gold market data belongs in a portable read-only service, independent of React and GSAP. Use authorized sources, verified timestamps and provenance. Convert ounces with exactly 31.1034768 g/troy oz.
- EUR/RSD conversions must use official NBS middle rates effective at each observation; never apply current FX to historical observations or fill missing dates with invented values.
- Private Gold API/NBS credentials must stay server-side in Magento; never React, VITE variables, browser requests or Git. Do not scrape GoldBroker's widget for a custom chart.
- Cache within provider terms, honor Retry-After, retain and label stale observations, disclose unknown market status, and never equate a source fetch timestamp with a trade or retail-price update.
- In real mode, chart periods/percentage changes may be enabled only with verified available history. Demonstration mode must label changes as illustrative examples. No iframe substitution. Keep loading/error/unavailable states, reduced motion and cleanup.

## Trust & Heritage
- Approved trust-heritage-assets are AI editorial art-direction references, not verified product photos or turntable frames. Never treat their markings as evidence.
- Scroll rotation must transform one consistent 3D mesh or use a dedicated consistent rendered sequence, never crossfade unrelated reference photographs.
- Verify markings against original catalog imagery. Do not invent serials or unseen reverse engravings. Label editorial model approximations; preserve original catalog fallback.
- Lazy-load 3D runtime, cap pixel ratio, render on demand, pause offscreen/hidden, dispose resources, respect reduced motion. Keep real market section disabled until user requests otherwise.

## Permanent section introduction rules
- No decorative horizontal lines beside eyebrow labels or subtitles anywhere, including dormant components. Functional progress indicators, focus outlines and link underlines are not decorative eyebrow lines.
- Section introductions follow one vertical flow: eyebrow, heading, description, CTA. Never split a short introduction between heading-left and description/CTA-right columns.
- Use natural compact vertical spacing; avoid needless ornament and excessive whitespace. Let headings wrap naturally according to available width, never force two lines when sufficient width exists. Preserve approved editorial typography, palette, photography and restrained animations.
- Two columns remain appropriate for meaningful text with photography, products, charts or interactive experiences; they are not a device to separate short introductory text.
- Current homepage order: Cinematic Hero and independent trust bar → original SEO introduction → Explore Collections → Trust & Heritage. Bestsellers follows Trust & Heritage. Live Gold Market is postponed, with no homepage placeholder or reserved space.
- Explore Collections uses the five approved real categories: Zlatne poluge, Zlatne pločice, Zlatni dukati, The Royal Mint, Poklon proizvodi. No silver or invented multipack main category. Preserve five-column desktop gallery and horizontal swipe-friendly mobile gallery; place the complete single-flow introduction above it.

## Product cards and Quick Buy (permanent)
- Bestsellers is gold-only, after Trust & Heritage. No further homepage sections without a request. Use reusable independent cards, gallery, pricing, specifications and Quick Buy components.
- Original catalog photography only for commerce; never generated replacement packshots or fabricated reverse views. Preserve names, SKUs and verified attributes. Snapshot prices and stock must be clearly dated and distinguished from live offers. Curated demo selection is not verified sales ranking.
- Shared pure-gold calculations: gross grams × purity fraction; price per pure gram = applicable selling unit price / pure-gold grams. Missing specifications suppress calculations. Tier pricing requires verified quantity tiers; advance-payment prices are not quantity discounts.
- One shared prototype cart and comparison state; no wishlist (owner removed it site-wide, 2026-12-04). No payments or real orders. Quick Buy and mini-cart reuse one native modal shell so scroll lock, focus trapping and backdrop persist during handoff. Restore focus on close.
- Full-width mobile Quick Buy, independently scrollable details, always-visible quantity/total/add controls and safe-area spacing. Accessible labels, touch targets, reduced-motion handling and genuine gallery views only.
- Avoid excessive corner rounding and decorative badges. Keep card prices/actions aligned and the primary add action visible without hover.

## SEO preservation — mandatory for every redesign task
- This is a visual redesign of an established site, not approval to replace content or restructure SEO. Before writing each homepage, category, product or CMS section, inspect its existing relevant SEO content and reference the preserved source inventory/mapping.
- Preserve original SEO paragraphs, keyword-rich headings, meaning, topical coverage, valuable internal links, anchor text and existing URLs. Do not remove, rewrite, substitute generic marketing copy or change routes without explicit owner approval, even if content does not fit the design. New marketing complements existing SEO content.
- Homepage baseline: docs/seo-audit.md, docs/homepage-content-mapping.md, docs/homepage-original-content.md and docs/seo/homepage-inventory.json. Keep unique content distinct from responsive/slider duplication; archive originals and record any proposed consolidation. A mapped/deferred block is not an approved deletion.
- Maintain one meaningful H1: “Investiciono zlato i srebro vrhunskog kvaliteta”, unless the owner explicitly approves an alternative. Hero marketing headlines are H2, never additional H1s. Maintain a logical H2/H3 hierarchy.
- Gold First campaigns do not authorize deleting silver keywords, headings, metadata coverage or navigation/category links. Report conflicts for manual approval.
- Flag stale information, unsupported financial statements, certification/ethical-sourcing claims and typos for manual review; preserve source wording and never silently correct or rewrite them. Do not present unresolved source claims as verified new marketing.
- Integrate long-form prose with readable widths, elegant editorial typography, natural paragraph spacing, meaningful links and photography; no generic bottom-page SEO dump, decorative eyebrow lines or split short introductions. Important text/anchors must exist independently of animation initialization or JS-only interactions.
- Final Magento Hyvä must render important content server-side through CMS pages/static blocks, PHTML and existing category/product data. Preserve existing Magento URLs, metadata/canonical ownership, structured data and SEO extensions; do not replace them with prototype functionality. React CSR is not the production SEO implementation.
- Preserve source title/description/canonical/schema/alt inventories for migration, and require review for changes. Prototype noindex is environment protection, not production robots configuration. Never modify the production site in a prototype task.
- Before release reconcile every deferred mapping row, compare initial HTML/no-JS output and link coverage, verify one H1, metadata, structured data, canonical/HTTP behavior and crawlability. Do not claim SEO preservation complete based only on a rendered browser snapshot.

## Interactive Investment Builder
- Builder follows Bestsellers; no subsequent sections without a request. Preserve original budget SEO heading, paragraph and both existing EUR landing links.
- Use the shared verified catalog and pricing utilities. Include only explicitly available gold products with valid selling prices and pure-gold specifications. Never invent prices, stock, tiers, FX or financial outcomes.
- Calculate in integer minor RSD units. Use verified fine-gold content when supplied, otherwise gross grams × purity. Respect stock, quantity tiers, existing cart quantities and the disclosed prototype cap. Disclose excluded delivery costs and snapshot date.
- Keep bounded deterministic recommendation logic independent of React and animation. Describe approximate search results as suggestions, never guaranteed optimal allocations or personalized financial advice.
- EUR budgets require an official NBS rate valid at calculation time; disable conversion if unavailable. RSD remains functional. No private keys in frontend code.
- Manual combinations persist until explicitly restored. Atomic add-all validates every line and merged quantities/prices, prevents duplicate submission and uses the existing shared local cart/modal.
- Investment Builder uses a compact 40/60 controls/results composition. No generated pedestal scene or floating packshot collage. Integrate original photographs in consistent gallery containers inside results; preserve markings and quantities. Keep presets/preferences compact, hide unavailable currency dropdowns, emphasize total cost and fine weight, and retain SEO guidance after the functional area. Respect reduced motion and keep totals immediately accurate.

## Investment Builder visual hierarchy
- Use dedicated integrated InvestmentProductCard presentations, never a separate tiny-photo gallery plus duplicate list. Original intact package photography should visibly occupy approximately 180–220px on desktop; crop exterior whitespace using accurate proportions, never stretch or alter markings. One item is horizontal, two/three use equal columns, four or more wrap accessibly.
- Preference cards require Lucide Layers, Scale and Coins (32–36px), readable titles/descriptions, gold selection border and check indicator. Preserve native radio semantics without default visible radio controls.
- Typography targets: editorial headline 56–64px, supporting copy 16–18px, budget 48–56px, preferences 16/14px, product names 18–20px, line prices 20–24px, main metrics 34–40px, readable secondary metrics. Never shrink every element to solve layout.
- Espresso summary with Wallet/Scale icons and prominent investment/pure-gold metrics; Warm Sand shopping-bag CTA at least 52–56px tall. Maintain accurate immediate values and reduced-motion-aware product entry, exit and rearrangement.

## Why invest in gold editorial
- WhyInvestInGold follows Investment Builder; no subsequent sections without a request. Keep H8 and P20–P22 verbatim until owner approval of corrections. Absolute source claims remain flagged for client review, never verified new promises.
- Keep the complete vertical text introduction beside the warm human-focused editorial image; no benefits grid or hidden SEO accordion. AI artwork is an illustration, never commerce photography.
- Preserve the quiet curtain reveal and restrained contained parallax, cleanup and reduced-motion behavior. P29–P32 remain mapped to the future value-preservation educational section.

## Owner presentation refinement
- Omit visible demo/prototype labels and the WhyInvestInGold review/AI captions per owner request. Retain provenance and unresolved SEO claim review in documentation. Keep factual catalog snapshot dates and do not submit real orders.
- More navigation uses a compact informational link grid without a product campaign image. Header uses relative elapsed time from the actual quote, never an invented fixed age; source stays in the tooltip.

- Owner approved integrating the original homepage H1 and P6 into the Explore Collections introduction, replacing its marketing title/copy. Do not render a duplicate standalone SEO introduction above it. Preserve one H1 and the unchanged gallery.

## Houses of Gold
- Manufacturers follows WhyInvestInGold. Preserve original H9 and all eight manufacturer collection URLs. No subsequent sections without request.
- Manufacturer profiles use original unchanged logos above dedicated landscape gold editorial photographs and compact country/description/CTA bodies. No silver imagery, isolated packshot boxes, fictional headquarters or logo recoloring. Preserve factual catalog descriptions and URLs even where local stock differs from editorial gold reference products. Generated scenes are illustrations, never proof of stock or a real facility.
- Manufacturers uses solid Warm Ivory #F3EDE3 only: no section background images, textures, gradients, shadows or oversized gold details. Match Explore Collections/Bestsellers 1800px container and gutters. Porcelain square cards with 80–100px logo headers, 180–220px editorial photos, 22–24px names and readable 15–16px body/CTA. Use authentic transparently prepared logos, local SVG flags, and paired 44–48px square controls above the gallery. Five cards on wide desktop, large swipe-friendly cards on mobile.
- Engelhard uses neutral craftsmanship imagery, never generated gold implying local availability; retain its existing catalog description and SEO link. Editorial photographs of other verified manufacturer products must not imply current local stock.
- Native horizontal scroll with previous/next boundary states, keyboard and touch; no autoplay. Selection changes the subtle gold border without layout shift. Keep links and descriptions discoverable without selection, reduced-motion handling and animation cleanup.

## Gold through the ages — cinematic history
- GoldThroughTheAges follows Manufacturers; no further sections without a request. Live Gold Market stays disabled.
- Preserve H16 and P29–P32 and original Cena zlata anchor outside changing scenes; retain claim-review flags in docs/gold-history-sources.md. Do not duplicate WhyInvestInGold prose.
- Five researched periods: ancient civilizations, Roman Empire, Middle Ages, modern era, contemporary catalog gold. Document dates and primary museum/mint/institution sources. Generated images are labeled editorial interpretations, never authenticated artifacts or commerce photography.
- Native vertical scroll is the scene clock. Desktop GSAP ScrollTrigger pin/scrub must reverse naturally, account for sticky header and release after five stages; target 150–250vh extra distance. Click/keyboard navigation maps to the same scroll positions. No wheel interception, autoplay, or click-only substitution.
- Mobile uses automatically activated normal-flow scenes with sticky readable timeline. Reduced motion disables pin and cinematic motion and retains all content. Provide skip navigation, inactive-scene focus protection and complete lifecycle cleanup.
- Keep data, semantic Tailwind components and portable DOM animation logic separate. Optimize responsive local imagery and prepare adjacent scenes near the viewport; no new 3D dependency or eager full-history image preload.
- Owner-approved mobile refinement: use a compact pinned cinematic frame on mobile/tablet when viewport height is at least 660px, with shared native-scroll scene clock, automatically centered timeline labels, masked photography and coordinated text reveals. Preserve readable text and visible CTA; short/landscape and reduced-motion viewports retain the normal-flow fallback. Desktop composition is unchanged.

## Private client service
- PrivateClientService follows GoldThroughTheAges; no subsequent sections without request. Preserve previous sections and keep market disabled.
- Warm ivory 45/55 editorial composition with dedicated local illustrative consultation photo, real HTML copy and mandatory 40px MessagesSquare/ShieldCheck/Handshake benefits. No fictional staff, premises or branding.
- Consultation uses the one shared App overlay and native Panel; no second manager. Optional budget, method-dependent contact validation, verified branches and privacy URL. No real submission, storage, analytics or CRM; explicitly labeled demonstration and non-booking confirmation. Clear personal inputs on close/success.
- New scheduling service needs client approval and server-side Magento integration. Keep verified contact links, no invented appointment slots, claims or policy. Calmer curtain/heading/benefit reveal and restrained parallax; no pin; reduced motion and cleanup required.

## Investment Journal
- InvestmentJournal follows PrivateClientService; no subsequent sections without request. Preserve previous sections.
- Single-flow introduction and blog CTA above asymmetric featured article and two stacked editorial cards. Stack on mobile, no carousel.
- Preserve original homepage H17–H20 and P35–P38 and verified article URLs; fourth article stays as a compact related reading link. Dates are verified update dates, never invented publication dates or reading times.
- Local AI editorial illustrations are not product photographs. No fabricated charts, market values, branding or inscriptions. Use accessible alt descriptions, lazy imagery, reduced-motion-aware masked reveal and cleanup.

## Store locator
- StoreLocator follows Investment Journal. No later sections without a request.
- Use verified branch data in src/data/storeLocations.ts; never copy fictional reference-image addresses/hours. Preserve branch URLs, phone and email anchors. Resolve official-source conflicts with the client; unknown hours remain unknown.
- Keep a single lazy MapLibre instance and replaceable authorized provider/style, visible attribution, honest loading/error/retry. No iframe, fake map, visitor geolocation, secret frontend key or paid subscription.
- Map camera and business-hours logic stay independent of React/GSAP. Stop prior flights on selection; reduced motion jumps. Animate only marker interiors; preserve geographic anchors. Cooperative mobile gestures and disabled wheel zoom must not trap page scrolling.
- See docs/store-locator.md for provenance, Saturday conflict, provider terms and Hyvä migration.

## Premium FAQ
- FrequentlyAskedQuestions follows StoreLocator; no Newsletter/Footer or later sections without request. Preserve all earlier sections and keep market disabled.
- Centered single-column intro, compact category navigation, one 950–1100px accordion and restrained support CTA. No split columns, background imagery, decorative eyebrow lines, rounded cards or tiny typography.
- Preserve original FAQ questions/complete answers/links in src/data/faqs.ts and archived inventory in docs/faq. Never invent payment/delivery/buyback terms. Retain client-review flags for original certification claims and Belgrade-only collection wording.
- One expanded question, native accessible buttons, closed panels inert, all answers in HTML before interaction. Interrupted transitions must not clip content; respect reduced motion and clean up animations. No fetch-on-click.
- Magento owns FAQPage schema; avoid duplicate schema and never promise rich results. See docs/faq/README.md.

## Cinematic newsletter and footer
- Newsletter and global footer follow FAQ as one connected espresso composition. Preserve all earlier sections and keep Live Gold Market disabled.
- Use authentic unchanged logo, local macro gold editorial artwork and photographic metallic transition; no fictional branding, inscriptions, investment guarantees or glossy gradient buttons.
- Footer destinations come from the original source inventory and verified branch data. Preserve silver and legal links; never invent social accounts, company details, policies or payment badges. Copyright year is dynamic.
- Prototype newsletter performs local email/consent validation only, with accessible errors/loading and explicit non-subscription confirmation. Never transmit, persist or log email addresses. Clear successful inputs and clean up timers. Future Magento integration owns actual subscription, CSRF and server validation.
- Scope cinematic reveals, clean up GSAP and respect reduced motion. Keep important footer links and copy in HTML without interaction.

## Premium category listing
- Reusable CategoryPage; initial fully designed path `/zlatne-plocice.html`. Preserve original category H1, complete prose, metadata inventory and SEO weight/manufacturer anchors. Additional pages require audited data/artwork, never fabricated catalogs.
- Reuse global Header/Panel, ProductCard, pricing/specification/gallery, Quick Buy, shared cart/comparison, FAQ and NewsletterFooter. One overlay owner; no duplicate commerce state. Keep homepage route lazy so category entry does not load history, map or 3D runtime.
- Four-column desktop/two-column mobile gallery and genuine comparison-oriented Investment View share one derived dataset. Filter drawer and dropdowns share query state; actual counts, multiselect, price bounds, sorting, active chips, pagination/load-more and Back/Forward restoration. Sticky offset follows measured header height and releases before editorial content.
- Original commerce photos only. Editorial category artwork is local responsive WebP. Separate lager/advance availability and prices; advance options are never quantity discounts. Date every snapshot, omit missing buyback/attributes, use pure metal weight and never change selling totals for buyback display.
- Shared prototype tab-session state stores only commerce IDs/quantities. No real commerce endpoints. Keep animations short, cancel interrupted transitions, respect reduced motion, and retain semantic content independently of animations. See category audit/content mapping for source flags and Hyvä migration.

## Category Phase 01 — The Gold Gallery 2.0
- Upper category composition is a compact dark cinematic hero with integrated breadcrumbs, one original H1 and verbatim introductory SEO paragraph. Keep text in one vertical flow and a cohesive photograph without hard split edges. Desktop height is content-driven around 320–400px; mobile has its own image beneath readable copy, never 100vh or a desktop crop.
- Dedicated local WebP editorial photography uses espresso stone, controlled directional light and restrained product proportions; no vault, olive branches, particles, beige travertine or fictional packaging. Generated scenes remain editorial interpretations and never replace commerce photography.
- Weight navigation is one compact continuous Ivory composition with dedicated unbranded metallic SVG denomination illustrations, including Sve gramaže. No packaged photographs, individual card borders, arrows or extra heading. Progressive sizes are decorative, never physical comparisons. Desktop labels 20–24px; mobile native scroll snap shows 3–4 options and brings the current route into view. Preserve original semantic links and accessible names. Use restrained lift/reflection and bottom indicators; never delay external navigation for motion.
- Manufacturer selection lives in the existing shared filter dropdown/drawer, with authentic proportional logos in checkbox options and original collection links. No separate manufacturer strip above the catalog or duplicate filter state.
- Masked heading, photographic curtain, short coordinated stagger and restrained hover motion must clean up and respect reduced motion. Semantic content stays visible without animation initialization. Reuse category data/components without homepage dependencies.
- Subsequent product cards, filtering, investment view, lower editorial/FAQ and other sections require separate approval. Phase 01 changes only the hero, breadcrumbs, weight/manufacturer navigation and their motion.

## Category Gallery refinement
- Category-only ProductCard listing presentation keeps canonical data and shared pricing/actions. Show original photography, manufacturer, shortened Serbian display title, selling price, concise availability and primary action; detailed specs remain in Quick Buy/Investment View.
- Owner rejected white photographic blocks and undersized packaging. Blend original catalog imagery into the surrounding Warm Ivory and enlarge intact packaging; no replacement artwork, stretching or altered markings. This supersedes the initial Porcelain photo-surface request for category gallery cards.
- Quick Buy stays along the photograph bottom, always discoverable and fully visible on touch/focus. Comparison remains in the photograph area without covering packaging. Preserve reduced-motion behavior and existing FLIP transitions.
- Manufacturer selection uses shared filters with authentic logos/names, custom visible checkbox states, compact weight choices, native details sections and preserved collection destinations. Keep modest space between denomination navigation and toolbar.

## High-End Commerce category direction (owner-approved 2026-12-02)
- Supersedes the earlier category weight illustrations and flat ivory product-photo treatment. Text-only 65–80px weight navigation preserves all real category destinations; no gold illustrations or thumbnails.
- Compact dark hero with original SEO copy, prominent factual trust icons and dedicated desktop/mobile scenes. Preserve approved global chrome and typography.
- Category Gallery uses authentic intact catalog packaging over dedicated photographic mineral environments, restrained contact shadows and a dark always-discoverable Quick Buy overlay. Never generate replacement product pixels or alter marks, proportions or colors. Original sources remain separate.
- Keep shared commerce, filters, URL state, Investment View and Quick Buy contents unchanged. One dark editorial guide banner may interrupt complete gallery rows; exclude it from counts and hide it for filtered/paginated results.
- Actual browser screenshots at all eight required widths and Quick Buy interaction are mandatory before visual sign-off. Static asset previews and successful builds do not replace browser verification.

### Owner correction to category photography
- Supersedes textured product environments: all category product photographs use the same flat, light studio background, without relief or stone texture. Preserve complete original packaging; do not use the rejected alpha-extracted cutouts or hover enlargement in gallery cards.
- Price amount and RSD must share coherent typography. Lower SEO content must remain complete but visually scannable, with wider desktop composition and readable mobile flow.
- Latest category correction: owner-sampled light cream #F8F3ED replaces previous photo surfaces consistently. Lower category SEO uses a full introduction beside editorial photography, then complete topic blocks; keep all original paragraphs and anchors discoverable.

### Unified product cards — owner reference, 2026-12-03
- Homepage and category galleries use the same ProductCard presentation: complete photograph on #F8F3ED, Porcelain information area, manufacturer, canonical name in Josefin Sans, weight/purity, selling price and verified price per pure gram, availability, full-width espresso purchase action, then Quick Buy/comparison along the bottom (desktop; see mobile rules below).
- This supersedes the minimal category-only card and photo-overlay Quick Buy direction. Preserve genuine alternate-photo hover and shared commerce behavior. Unavailable items open existing purchase options, never add unavailable stock.

## Private Showroom PDP — Phase 01
- Reuse the one App commerce/overlay owner and audited product schema for four existing routes. Fullscreen gallery shares the active genuine view, native Panel, focus restoration and scroll lock. No invented reverse images or generated commerce details.
- Preserve configurable lager/advance SKU identity, source default-selection behavior, price, availability and genuine tiers. `productPurchase.mjs` validates merged quantities and integer minor-unit totals for PDP/Quick Buy/sticky/cart. Buy Now opens the existing non-transactional review only.
- Advance remains blocked until owner resolves source 08–17 versus terms 08–16, holiday calendar and order-minimum scope. Never enable by guessing; preserve original disclaimer and display the conflict.
- Source originals are only 342–500 px; do not promise high-resolution macro detail. Retain original files and provenance. Lower original product content remains in data and source archive for separate visual refinement; never treat deferred content as deleted.
- See docs/product-detail-audit.md and docs/product-content-mapping.md for audit, limitations and Hyvä requirements. Keep snapshot date distinct from product update time and gross gram price distinct from pure-gold investment calculations.
- Owner refinement (3 December 2026): PDP uses a calm flat warm gallery with intact original photographs, contained two-column desktop composition, compact price-mode choices, one dominant add action and secondary Buy Now link. Keep weight links visible; original advance conditions and secondary price/buyback figures use native details, with advance conditions opening on selection. This supersedes the initial stone-showroom PDP presentation; preserve all audited data and eligibility rules.

## Complete product detail — Phase 02
- Preserve the completed upper gallery/purchase panel. Lower sequence: sticky anchor navigation → actual technical specifications → original description/authenticity/packaging editorial → full manufacturer history and original why-buy list → catalog alternatives → reviews → applicable original FAQ/education → existing global newsletter/footer. Optional absent source sections are omitted, never invented or copied from gold onto silver.
- All original lower prose/headings/links remain visible in normal flow; `src/data/product/content.json` extracts specifications without rewriting source HTML. Preserve source-review flags and silver purity conflict. Consult docs/product-detail-audit.md and docs/product-content-mapping.md before changes.
- Shared ProductCard and Quick Buy handle recommendations; same manufacturer/family different weights or comparable same-weight other manufacturer only. Exclude gift/multipack substitutions from standard groups; date snapshots; explicit configuration before buying. No invented Magento relationships.
- Reviews use the single App/Header/Panel overlay. Source fields are price/quality stars, name, Email (source incorrectly calls this `title`) and comment. Local-only validation, explicit demonstration, no posting/storage, clear inputs on close/success. Never expose email as a review title in Magento. No fake reviews/ratings or purchase verification.
- Neutral generated metal texture is editorial only; authentic product photos/logos remain unchanged. Scoped GSAP curtain/reveal/subtle parallax must clean up and skip reduced motion. Header-offset content navigation and sticky purchase must not obstruct dialogs, newsletter/footer or keyboard inputs.

## Complete purchase journey — Private Vault
- Full cart `/checkout/cart/`, checkout `/checkout/`, and local conventional success mapping `/checkout/onepage/success/` share App commerce state; Buy Now navigates to checkout and Mini Cart links to actual local pages. No duplicate cart, authentication or overlay manager.
- Centralize integer-minor totals, configured SKU/mode identity, eligibility and immutable PII-free demonstration snapshot in purchaseJourney. Keep stock and advance lines separate, gross gold/silver masses separate, real tiers only, no fabricated taxes/discounts/FX or reservation countdown.
- Audit: docs/purchase-flow-audit.md and docs/checkout-integration-mapping.md. Advance hours/calendar/minimum scope and mixed-order support remain unresolved; do not enable them by guessing. Delivery value boundary is <=200,000 RSD per published terms, but live 360 RSD shipping conflicts with published freight/insurance rules. Unknown shipping fee is never zero and cannot produce a completed order. Headquarters pickup has observed zero fee. Cash is observed but scope unconfirmed; bank transfer is the verified demo payment path.
- Checkout/success use minimal authentic-logo chrome and legal/support footer, no newsletter or homepage runtime. Cart retains global chrome/footer. Mobile has progressive accessible sections and expandable dark summary; preserve in-memory inputs across cart navigation and revalidate when contents change.
- Explicit local demonstration only. No real orders, payments, emails, invoice or bank instructions. Do not store customer details, JMBG/passport, addresses or credentials in browser storage, logs or artifacts. Use fictional QA values. Clear personal inputs only on successful local submission or refresh; success snapshot contains commerce data only. Preserve cart on failure, comparison on success, and guard duplicate confirmation. Refresh/direct success without snapshot shows an honest empty state.
- Keep original legal agreement and policy links; no invented company identifiers, pickup locations or commercial claims. Production Magento owns quote/rate validation, consent, CSRF, authentication, inventory, legal wording and transactional communication.

## Mobile product cards — owner direction (2026-12-04, permanent)
- About 90% of traffic is mobile. Every product listing that uses ProductCard (category gallery, homepage Bestsellers, PDP recommendations and any future listing) uses the same compact mobile card below the `sm` breakpoint. Desktop/tablet presentation is unchanged.
- Mobile card: ~168px photograph on #F8F3ED, manufacturer, canonical name, weight · purity, selling price and a single-line full-width purchase action. Price per pure gram and availability are hidden on mobile only; they remain in Quick Buy, PDP and on desktop cards.
- Quick view (eye) sits in the top-left and comparison in the top-right corner of the photograph on mobile, with 44px touch targets and accessible names; no bottom action row on mobile.
- Everything must line up across a row regardless of title length: the name reserves a fixed three-line height (line-clamp 3, full name in title attribute) and weight/purity is a single truncated line, so weight, price and purchase action share baselines.
- Mobile product rails (homepage Bestsellers, PDP recommendations) show about 1.5 cards per screen (62% columns).
- Mobile spacing between product cards: 8px horizontally, 12px between grid rows.
- No wishlist anywhere on the site: no heart buttons, wishlist state, storage or "save for later" controls. Do not reintroduce without an owner request.

## Mobile filters and sorting — owner direction (2026-12-04, permanent)
- Below `sm`, category filters and sorting open as bottom sheets (reference pattern: kidsland.me category pages, adapted to Zlatni Standard palette and typography): drag handle, espresso header with Josefin title and round close button, ivory body, swipe-down dismissal, sticky "Prikaži N proizvoda" action. Desktop keeps the right filter drawer and sort dropdown.
- Both sheets reuse the single App/Header native Panel (`sheet` mode, overlays `filters` and `sort`): focus containment, Escape, focus restoration and scroll lock stay shared. No second overlay manager.
- Filter groups render as separate Porcelain cards on mobile; sorting is a full-width option list with the selected option marked in gold. Selecting a sort applies it and closes the sheet.
- The category toolbar does not show the "Cene i dostupnost: <dates>" snapshot line (owner removed it). Snapshot dates remain in data, Quick Buy and documentation.
- Text-entry fields render at 16px below 768px through one global `@layer base` rule in src/styles/global.css.
- Newsletter mobile/tablet photograph fades into the vault background instead of ending with a hard edge behind the eyebrow.

## Product detail on mobile — owner direction (2026-12-04, permanent)
- Mobile PDP breadcrumb stays on one line; the current-product item is hidden below `sm` because the H1 follows immediately. Desktop keeps the full trail.
- Purchase mode (lager/avans) is a segmented control: one espresso/25 frame, two equal options, selected option espresso with a gold dot, no white cards; applies to PDP and Quick Buy on all widths.
- Quantity stepper and the "Dodaj u korpu" button share one row with identical height and a single-line label (no mode-dependent label); clicking without a mode focuses the selector and shows a status hint. Purchase-panel surfaces (weight links, details) are transparent with thin espresso borders, not Porcelain.
- Weight links form one five-column row on mobile. Verify narrow phones (320–360px) too: nothing may force the page wider than the viewport.
- Before a purchase mode is chosen, the sticky purchase bar shows the same default price as the panel (stock price "po komadu"), never a dash.
- Product recommendations show no per-card "Snimak kataloga" captions or rail footnote (owner removed them); cards stay aligned.
- Horizontal overflow guard: visually-hidden (`sr-only`) or absolutely positioned text inside horizontally scrolling rails must have a positioned ancestor inside the rail (ProductCard root is `relative`). Otherwise it escapes the rail, widens the mobile layout viewport and makes the whole page zoom out and shift sideways. Verify `innerWidth` equals the emulated width after load on PDP, homepage and category.

## Cart and checkout on mobile — owner direction (2026-12-04, permanent)
- Purchase steps stay on one row on mobile with short labels (Korpa / Podaci / Potvrda) and an underline per step; full names remain for screen readers and on wider screens. Completed steps show a check.
- Cart lines on mobile are flat rows separated by thin espresso borders (no white cards): photo, manufacturer, name, mode, weight, then quantity stepper and line total on one row. No "Dostupno u snimku kataloga" text; only "Nije dostupno" when relevant.
- Promo code is a bordered disclosure row with Tag icon and Plus/close indicator (no native triangle); input and "Primeni" share one row. Local-only message, no discount calculation.
- Mobile order-summary header is a single line ("Porudžbina · N" + total); mobile sticky cart bar is espresso with Sand action, matching the PDP sticky bar.
- Cart/checkout grids use `grid-cols-[minmax(0,1fr)]` on mobile so summary content can never widen the page.
