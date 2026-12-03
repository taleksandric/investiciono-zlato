# Asset provenance and art direction

Research date: 29 November 2026. Original site: https://investiciono-zlato.rs/.

## Original branding

Unchanged logo: `/media/logo/stores/1/logo.png`, saved as `public/images/logo-original.png`. The official footer logo is retained as `logo-footer-original.png` but unused. No recreation, filtering or recoloring of logo artwork.

Original custom CSS: `/static/version1792154343/frontend/Smartweb/zlatnistandard/sr_Latn_RS/css/style.min.css`. Its BrandonGrotesque-Regular/Medium aliases point to JosefinSans-Regular.ttf and JosefinSans-Medium.ttf. These actual original files are stored locally. The Magento base stylesheet also declares Open Sans, but the site's custom functional typography uses Josefin Sans. Additional display font: Cormorant Garamond 500, downloaded from Google Fonts; Serbian Latin supported. Original site colors include #3a2111 and #cfa348; new approved palette is documented separately.

Product reference sources (original files, unchanged):
- Gold 1000g: https://investiciono-zlato.rs/media/catalog/product/c/h/chaf_1000g_guss_vs_pk_druck1_2.png
- Silver Engelhard 10oz: https://investiciono-zlato.rs/media/catalog/product/i/m/img-s-3_2.png
- Franc Jozef ducat: https://investiciono-zlato.rs/media/catalog/product/1/f/1fach-dukaten-av_2.png
- First investment 1g: https://investiciono-zlato.rs/media/catalog/product/c/h/chaf_1g_feingoldbarren_vs_pk_druck_5_2.png

The source homepage navigation HTML supplied all category paths in navigation.ts. Silver's existing navigation has no nested categories; no hierarchy was invented. Live homepage lists Belgrade, Novi Sad and Niš branches and LBMA refinery products. Trust copy refers to products/refineries, not retailer certification. Unverified discretion claims were replaced with neutral quality language. No fabricated price freshness, discounts or returns are shown. Cart prices are explicitly dated catalog snapshots, documented below.

## Generated backgrounds

Built-in imagegen used with the authentic product images as references. Eight unique outputs were encoded to WebP without compositing or changing content. These are editorial interpretations, not replacements for original product photography. Engraving/serial fidelity must be reviewed before production advertising. No generated video capability was used; all delivered scenes are still images with restrained CSS motion.

Shared prompt: “Use case: ads-marketing. Create a photoreal luxury editorial background photograph for Zlatni Standard Private Vault website. Warm espresso #352A23 architecture, deep brown shadows #191512, restrained champagne highlights, tactile dark marble. No UI, no headings, no added logos, no invented stamps or serial numbers. Preserve authentic product shape and existing markings from supplied product reference, no fictional branding. Magnificent cinematography, realistic material texture, calm sophisticated private banking atmosphere, no particles, no casino.”

### gold-desktop

Output: `public/images/hero/gold-desktop.webp`

Specific prompt: Wide landscape 16:9. A monumental close-up of the reference C. Hafner gold bullion in its authentic packaging presented on dark marble at RIGHT, secondary bars behind, discreet circular vault architecture in deep background. Left 50% calm dark negative space for HTML copy.

### gold-mobile

Output: `public/images/hero/gold-mobile.webp`

Specific prompt: Portrait 9:16. Dedicated mobile composition. Reference C. Hafner gold bullion in authentic packaging dramatically lit in LOWER HALF on marble, softly blurred private vault espresso architecture. TOP 48% dark empty space for HTML text, bottom 12% dark space. Monumental camera scale.

### silver-desktop

Output: `public/images/hero/silver-desktop.webp`

Specific prompt: Wide landscape 16:9. Unique composition of reference Engelhard silver bars at RIGHT on layered dark slate architectural plinths, cool sophisticated silver reflections against warm espresso background, narrow warm light slit. Left 50% dark quiet negative space.

### silver-mobile

Output: `public/images/hero/silver-mobile.webp`

Specific prompt: Portrait 9:16. Dedicated mobile composition of reference Engelhard silver bars across LOWER HALF on sculptural dark slate steps, cool metallic reflections with espresso architecture and fine warm light strip. TOP 48% empty dark negative space, bottom 12% dark.

### ducats-desktop

Output: `public/images/hero/ducats-desktop.webp`

Specific prompt: Wide landscape 16:9. Macro editorial composition reference authentic Franc Jozef gold ducat at RIGHT, leaning on edge with another resting on textured chocolate velvet and dark stone. Show exquisite exact portrait craftsmanship and milled rim. Warm raking light, shadows. Left 50% dark quiet negative space.

### ducats-mobile

Output: `public/images/hero/ducats-mobile.webp`

Specific prompt: Portrait 9:16. Dedicated composition authentic reference Franc Jozef ducats, detailed portrait and fine rim, resting at angles on chocolate velvet and dark stone in LOWER HALF. Warm raking light. TOP 48% empty espresso dark space for text, bottom 12% dark.

### first-desktop

Output: `public/images/hero/first-desktop.webp`

Specific prompt: Wide landscape 16:9. Intimate approachable luxurious reference small 1g C. Hafner gold bar in its ORIGINAL full protective assay card on a warm walnut desk at RIGHT, tasteful ivory envelope behind, architectural espresso room, soft afternoon light. Correct small gold-to-card proportions, no extra labels or props. Left 50% dark quiet space.

### first-mobile

Output: `public/images/hero/first-mobile.webp`

Specific prompt: Portrait 9:16. Dedicated mobile composition reference small 1g C. Hafner bar in ORIGINAL full protective assay card laid on walnut desk in LOWER HALF with ivory envelope, correct very small gold-to-card proportions, warm afternoon light, espresso architectural background. TOP 48% dark empty space, bottom 12% dark.

## Refinement — showroom campaign (29 November 2026)

Ten new optimized WebP assets replace the active eight hero scenes and add Royal Mint/gift menu editorials. Original first-pass assets remain as historical references. Images are generated editorial interpretations; original photography is used for cart thumbnails. No video was created.

### gold-desktop-v2

Output: `public/images/hero/gold-desktop-v2.webp`

Prompt: Landscape 16:9, reference C Hafner bullion in packaging set at a subtle angle on low espresso stone plinth in RIGHT third, one second product resting flat behind it. Product is small enough to see its complete surroundings. Sculptural bronze doorway far behind, softly illuminated travertine wall, no literal giant safe door. LEFT 50% dark quiet wall reserved for HTML text. Main package occupies 22% image width and 50% height, entire group under40% width.

### gold-mobile-v2

Output: `public/images/hero/gold-mobile-v2.webp`

Prompt: Portrait 9:16, dedicated arrangement reference C Hafner bullion in packaging at lower right on low stone platform, another flat behind. TOP 52% dark uncluttered architecture reserved for HTML copy. Entire product group confined x28–85%, y56–84%, leave bottom16% dark clear. Package only25% image height. Beautiful warm bronze doorway receding behind, coherent shadows and depth, no close crop.

### silver-desktop-v2

Output: `public/images/hero/silver-desktop-v2.webp`

Prompt: Landscape 16:9, three reference Engelhard silver bars lying and leaning at shallow angles in RIGHT third on two stepped graphite limestone plinths. Collection group occupies35% width, tallest bar45% height, complete generous margins. Brushed bronze partition and long horizontal light reveal behind, cool reflected sky on silver but warm espresso room. LEFT50% empty quiet dark area for HTML.

### silver-mobile-v2

Output: `public/images/hero/silver-mobile-v2.webp`

Prompt: Portrait9:16, dedicated arrangement of reference Engelhard silver bars in a low reclining composition on layered espresso stone. TOP52% calm dark wall for HTML. Entire products confined to x15–85%,y58–83%, leaving bottom17% dark. Small realistic bullion in large beautifully proportioned room, cool reflections, warm bronze light edge.

### ducats-desktop-v2

Output: `public/images/hero/ducats-desktop-v2.webp`

Prompt: Landscape16:9, two authentic reference Franc Jozef ducats casually leaning on short bronze gallery support at RIGHT on broad honed dark brown travertine table. Coins remain modest scale, group30% width, coin diameter32% image height. Left50% dark uncluttered wall. Directional warm light reveals fine authentic portrait texture, crisp contact shadows, foreground table edge and softly lit architectural niches receding into depth. No velvet cliché or giant medallion.

### ducats-mobile-v2

Output: `public/images/hero/ducats-mobile-v2.webp`

Prompt: Portrait9:16, two reference Franc Jozef ducats arranged in LOWER THIRD on brown travertine table, low bronze gallery support. Coin diameter20% image height. All products between y59–83%,top52% quiet dark espresso architecture, bottom17% dark. Distinct delicate craftsmanship, no enlarged giant coin. Air around every object.

### first-desktop-v2

Output: `public/images/hero/first-desktop-v2.webp`

Prompt: Landscape16:9, intimate luxury showroom desk with reference tiny C Hafner1g in its original full assay packaging lying slightly angled on warm travertine at RIGHT beside an unmarked ivory envelope. Whole package only30% image height,40% group width. Large architectural room, bronze screen, afternoon warm light. LEFT50% deep espresso quiet negative space. Correct tiny gold to package proportions. Nothing cropped.

### first-mobile-v2

Output: `public/images/hero/first-mobile-v2.webp`

Prompt: Portrait9:16 dedicated scene: reference tiny C Hafner1g in its original full assay card on warm travertine desk with unmarked ivory envelope, small package 22% image height. Products confined to lower zone y59–83%,top52% dark uncluttered wall for HTML,bottom17% dark. Atmospheric bronze partition, realistic soft shadows. Approachable sophisticated still life, no giant packshot.

### royal-editorial

Output: `public/images/hero/royal-editorial.webp`

Prompt: Portrait3:4 substantial navigation campaign photo. Reference Royal Mint Britannia bar in original assay card naturally leaning on low brushed bronze ledge in deep espresso stone architectural niche. Entire package about45% image height, centered with generous space. Top and bottom negative space. Warm raking light, exact original artwork, no extra logo or copy.

### gift-editorial

Output: `public/images/hero/gift-editorial.webp`

Prompt: Portrait3:4 navigation campaign photo. Reference red gift gold card (full original artwork unchanged) resting at an angle on a warm travertine table with subtle espresso architecture and bronze reflections behind. Product about45% image height, centered with air around. Restrained warm light, realistic contact shadows, luxury composed gift scene, no additional text or markings.

Four follow-up edits removed unintended wristwatches from gold-mobile-v2, silver-mobile-v2, first-mobile-v2 and gift-editorial. Prompt: “Remove the wristwatch and its cushion/display case completely. Replace that region with matching uninterrupted architecture. Preserve product, packaging, composition and lighting.”

Additional unchanged reference photography:
- Royal Mint: https://investiciono-zlato.rs/media/catalog/product/1/o/1oz-britannia-au-bullion-bar-side-1.jpg.jpg
- Gift: https://investiciono-zlato.rs/media/catalog/product/z/s/zs_2_kartica2_front-ezgif.com-webp-to-jpg-converter.jpg

Catalog snapshot prices, checked 29 November 2026, not live prices or offers:
- 1g C. Hafner: 15,479 RSD — https://investiciono-zlato.rs/zlatna-poluga-1g.html
- 10oz silver: 192,289 RSD — https://investiciono-zlato.rs/srebrna-poluga-10-oz.html
- Small Franc Jozef ducat: 48,972 RSD — https://investiciono-zlato.rs/mali-dukat-franc-jozef-3-49-g.html


## Gold-first additions — 2026-11-29
Local generated editorial interpretations: market/gold-market-editorial.webp (C.Hafner original gold-1000g reference), hero/bullion-desktop-v2.webp and hero/bullion-mobile-v2.webp (original Royal Mint reference). Originals unchanged; no generated image serves as product detail photography. Warm ivory travertine with small authentic product for market section; espresso architectural Britannia campaign with separate portrait composition.

## Trust & Heritage — approved references and consistent 3D model

User folder `/home/tijana/Downloads/trust-heritage-assets/` reviewed: README, reference-board-01, front and showroom views. These are AI editorial concepts only, not evidence of product markings, dimensions or authenticity. Lighting/espresso materials/plinth composition informed the new scene. None are used as rotation frames, crossfades or product-detail evidence.

Original verified100g source: https://investiciono-zlato.rs/c-hafner-zlatna-poluga-100g.html and original image https://investiciono-zlato.rs/media/catalog/product/c/h/chaf_100g_feingoldbarren_vs_pk_druck1_2.png saved unchanged at `public/images/products/gold-100g.png`. Observed markings: C.HAFNER, seit1850, GERMANY,100g, FEINGOLD,999,9. This differs from the approved AI references' upright lettering/serial layout. Model front uses UV mapping of the original catalog face pixels, not generated engravings. No invented serial or certification stamp is added.

`src/animations/heritage/scene.ts` constructs a single rounded 3D bullion mesh with physical metal material, studio environment reflections, a procedural stone plinth and soft contact shadow. Its real Y-axis rotation follows scroll through360degrees. The rear is intentionally unmarked because reverse details were not verified; model proportions/edges are editorial approximations, not a manufacturing CAD replica. Original package image remains the fallback and catalog destination remains available. No new AI image generation used.

## Explore Collections — 2026-11-29

Five dedicated light editorial campaign images created with the built-in imagegen tool, using unchanged local original catalog references: gold-100g.png, gold-1g.png, ducat.png, royal-mint.jpg and gift.jpg. Full prompts and reference mapping are in `docs/collection-asset-prompts.json`. Outputs: `public/images/collections/{bars,plates,ducats,royal,gifts}.webp`,800×1000,quality86, local lazy-loaded assets. Soft daylight, ivory plaster and travertine unify the five distinct product compositions. These are editorial interpretations, not product detail evidence; original catalog photographs remain unchanged. Gift composition omits the original promotional footer text. No fictitious new category or serial added.

## Bestsellers / Quick Buy — original catalog assets, 2026-11-29

Commerce cards use original product photography, never generated editorial collection images:
- Existing `products/gold-100g.png` from C. Hafner 100 g product page.
- Existing `products/ducat.png` from small Franc Jozef product page.
- `products/gold-10g.webp`: original `chaf_10g_feingoldbarren_vs_pk_druck_5_2.webp`, downloaded from the rendered gallery at https://investiciono-zlato.rs/zlatna-poluga-10g.html.
- `products/ducat-large.webp` and `ducat-large-reverse.webp`: original `gold_vierfacherdukaten_back_1.webp` (portrait) and `gold_vierfacherdukaten_front_1.webp` (eagle), downloaded from https://investiciono-zlato.rs/veliki-dukat-franc-jozef-13-96-g.html. Catalog filenames use back/front in this order; both views were inspected in the original gallery.

Browser-rendered lager price snapshots: 100 g 1,304,448 RSD; 10 g 134,848 RSD; large ducat 191,453 RSD; small ducat 48,972 RSD. Pages for both ducats reported ordering unavailable; bar and plate showed a selectable lager option. No stock quantities were provided. Search-index snapshots differed, so rendered pages were used. Advance-payment prices are separate payment options, not quantity discounts. No verified quantity tiers were shown; the optional tier model stays empty. The curated prototype selection has no verified sales ranking. Local add-to-cart remains demo behavior even for unavailable catalog products.

## Investment Builder showroom — 29 November 2026
- `public/images/investment/showroom.webp`: generated using built-in ImageGen, empty espresso architectural showroom with three travertine platforms. Decorative environment only, no products or markings baked in. Optimized local WebP; mobile retains the same composition at 3:2, desktop crops to 2:1.
- Actual selected products reuse original catalog `gold-1g.png`, `gold-100g.png`, `gold-10g.webp`. CSS crops only exterior whitespace around complete packaging; original files and markings remain unchanged. Exact quantities are HTML labels and result rows, not generated image content.
- Prompt: Photorealistic-natural architectural background for a luxury gold investment configurator, landscape 1536x1024. Empty elegant travertine display plinth with three shallow broad adjacent steps across lower third, platform tops around 70% image height, photographed straight on slightly above surface. Dark warm espresso plaster walls with a single softly lit architectural arch, restrained bronze seam at right edge, soft warm directional light from upper right, real limestone pores and natural shadows. Private Vault palette #191512 #352A23 #AD8A4D #C9B69A. Refined product showroom, generous empty space above each platform for dynamically overlaid small catalog products. No products, gold bars, coins, packaging, text, logos, prices, buttons, people, vault doors, particles or glossy gradients. Photorealistic quiet luxury editorial photograph.

## Why invest in gold — 30 November 2026

- Built-in ImageGen editorial illustration, using original `public/images/products/ducat.png` (Franc Jozef catalog coin) as visual reference. Generated markings are not evidence or replacement catalog photography. Visible AI illustration caption.
- `public/images/editorial/why-invest-in-gold/hands-desktop.webp`: 1024×1536; `hands-mobile.webp`: 768×1152. Same composition, responsive square crop on mobile; WebP quality 86/84.
- Prompt: Use case: photorealistic-natural. Create a dedicated premium editorial photograph, portrait 1024x1536, for a warm ivory luxury gold website. Supporting reference: the supplied original catalog Franz Joseph gold ducat establishes authentic portrait and rim details only; this is an atmospheric editorial interpretation, not a catalog replacement. Close-up natural human hands gently holding a small authentic gold ducat by its edges above a warm pale limestone table with an understated folded flax linen cloth. Coin realistically 20mm in diameter, small relative to adult fingers, visible warm metallic relief based on reference, no invented serials or extra markings. Natural skin pores and believable anatomy, simple ivory linen sleeve, no jewelry, no watch, no face. Three-quarter camera angle, shallow but not excessively blurred depth, fingers and coin in sharp focus in central middle third; generous softly sunlit cream negative space above and below, subtle architectural shadow sweeping diagonally. Refined editorial stillness, warm ivory #F3EDE3, sand #C9B69A, espresso shadows, restrained natural gold. No stone pedestals, vaults, huge bullion, packaging, UI, text, logos or decorative gold particles. Compose so central hands and coin also remain fully visible in a centered square mobile crop. Realistic understated luxury, no artificial edge blur or vignette.

## Houses of Gold — 30 November 2026

Original manufacturer logos are copied unchanged from the existing homepage. CSS trims only exterior whitespace for optical alignment; no recoloring or regenerated marks. Product photographs are original catalog assets, compressed to local WebP; C. Hafner uses the already stored 100 g catalog image. No new generated imagery.

- **Argor-Heraeus** — collection: https://investiciono-zlato.rs/brend/argor_heraeus; logo: https://investiciono-zlato.rs/media/amasty/shopby/option_images/slider/Argor_Heraeus_Logo-2-ezgif.com-webp-to-jpg-converter.webp; photo: https://investiciono-zlato.rs/media/catalog/product/cache/6d3a5fe610d2cbee1e55df8c77d0f7b1/g/o/goldbarren_argor_heraeus_100g_front_2_1.jpg; local assets: `public/images/manufacturers/argor_heraeus-logo.webp`, `public/images/manufacturers/argor_heraeus-product.webp`.
- **C. Hafner** — collection: https://investiciono-zlato.rs/brend/c_hafner; logo: https://investiciono-zlato.rs/media/amasty/shopby/option_images/slider/c-hafner-logo-EN-1.webp; photo: https://investiciono-zlato.rs/media/catalog/product/cache/6d3a5fe610d2cbee1e55df8c77d0f7b1/c/h/chafner-0-5g-front-card_2.png; local assets: `public/images/manufacturers/c_hafner-logo.webp`, `public/images/manufacturers/c_hafner-product.webp`.
- **Engelhard** — collection: https://investiciono-zlato.rs/brend/engelhard; logo: https://investiciono-zlato.rs/media/amasty/shopby/option_images/slider/Logo_Engelhard-1.webp; photo: https://investiciono-zlato.rs/media/catalog/product/cache/6d3a5fe610d2cbee1e55df8c77d0f7b1/i/m/img-s-3_2.png; local assets: `public/images/manufacturers/engelhard-logo.webp`, `public/images/manufacturers/engelhard-product.webp`.
- **Heimerle + Meule** — collection: https://investiciono-zlato.rs/brend/heimerle_meule; logo: https://investiciono-zlato.rs/media/amasty/shopby/option_images/slider/uhm_logo-1.webp; photo: https://heimerle-meule.com/_next/image?url=%2Fassets%2Ff%2F288899753408853%2F750x563%2Ff05ebf38cb%2Fheimerle-meule_investment-products_precious-metals-bars_007.jpg&w=3840&q=75; local assets: `public/images/manufacturers/heimerle_meule-logo.webp`, `public/images/manufacturers/heimerle_meule-product.webp`.
- **Heraeus** — collection: https://investiciono-zlato.rs/brend/heraeus; logo: https://investiciono-zlato.rs/media/amasty/shopby/option_images/slider/Heraeus-Logo.wine-1.webp; photo: https://investiciono-zlato.rs/media/catalog/product/cache/6d3a5fe610d2cbee1e55df8c77d0f7b1/i/m/img-s-1_2.png; local assets: `public/images/manufacturers/heraeus-logo.webp`, `public/images/manufacturers/heraeus-product.webp`.
- **Münze Österreich** — collection: https://investiciono-zlato.rs/brend/munze_osterreich; logo: https://investiciono-zlato.rs/media/amasty/shopby/option_images/slider/muenze-oesterreich-logo-1.webp; photo: https://investiciono-zlato.rs/media/catalog/product/cache/6d3a5fe610d2cbee1e55df8c77d0f7b1/g/o/gold_philharmoniker_1oz_backdated_front_2.jpg; local assets: `public/images/manufacturers/munze_osterreich-logo.webp`, `public/images/manufacturers/munze_osterreich-product.webp`.
- **The Royal Mint** — collection: https://investiciono-zlato.rs/brend/the_royal_mint; logo: https://investiciono-zlato.rs/media/amasty/shopby/option_images/slider/gm-47730ab6-4c49-41f0-9856-ba8aa0b8ce75-spac2153-the-royal-mint.webp; photo: https://investiciono-zlato.rs/media/catalog/product/cache/6d3a5fe610d2cbee1e55df8c77d0f7b1/1/0/100g-the-royal-mint-zlatna-poluga.jpg.jpg; local assets: `public/images/manufacturers/the_royal_mint-logo.webp`, `public/images/manufacturers/the_royal_mint-product.webp`.
- **Valcambi** — collection: https://investiciono-zlato.rs/brend/valcambi; logo: https://investiciono-zlato.rs/media/amasty/shopby/option_images/slider/logo-valcambi-sa-1.webp; photo: https://investiciono-zlato.rs/media/catalog/product/cache/6d3a5fe610d2cbee1e55df8c77d0f7b1/i/m/img-s-6_2.png; local assets: `public/images/manufacturers/valcambi-logo.webp`, `public/images/manufacturers/valcambi-product.webp`.

Heimerle + Meule collection had no listed products at review. Its official homepage photograph illustrates the manufacturer’s own product range, not an assertion of local stock. Official-photo reuse permission for production has not been established; obtain approval or replace with a client-supplied photograph before launch. Existing-site asset ownership/usage remains with the client and respective brands.

## Manufacturer editorial redesign (2026-11-30)
Created with the built-in imagegen tool, not CLI. Nine locally saved optimized WebP assets in `public/images/manufacturers/*-editorial.webp`; original logo files unchanged. These are AI editorial interpretations, not facility photographs or sale-item packshots. Reference markings visually compared; minor rendering differences remain inherent to illustration. Do not reuse as commerce images.

Prompt set (shared): photorealistic luxury editorial landscape 1536×1024, reference product preserved with exact markings/packaging, naturally grounded, warm ivory limestone/champagne/espresso grading, directional sunlight, photographic depth, no silver, no added captions/logos/serials, no white studio box, no invented facility. Distinct scene directions:
- c_hafner: original packaged 100g on limestone bench, sunlit plaster atelier, diagonal light. Reference `/images/products/gold-100g.png`.
- argor_heraeus: original black 100g assay card on brushed bronze and espresso stone, distant window reflection. Reference existing argor_heraeus-product.webp.
- munze_osterreich: original Philharmonic organ-side coin on warm engraving worktable, raking light, blurred tools. Reference existing munze_osterreich-product.webp.
- the_royal_mint: original packaged Britannia on limestone ledge, softly blurred carved arch. Reference existing the_royal_mint-product.webp.
- valcambi: 10g bar diagonally in a shallow limestone recess and brushed bronze. Reference https://valcambi.com/wp-content/uploads/2024/08/2_MintedBars_10g_Au_9999_Front.jpg .
- heraeus: 100g bar on espresso stone beside warm sand jeweller cloth. Reference https://azweust1ieh606.blob.core.windows.net/azweusc1wjo540/media/f1/e3/24/1730795035/87892100-au-100g-minted-front.png .
- heimerle_meule: complete original gold UnityBar tray grid on travertine workbench, warm manufacturing still life. Reference official Unity products page image `heimerle-meule_investment-products_unity-bar.jpg`.
- engelhard: vintage gold bar diagonally on patinated bronze with blurred archival paper and limestone window shadows. Reference https://www.images-apmex.com/images/products/1-oz-gold-bar-engelhard-e-logo-in-assay-card_63942_Rev.jpg .
- architecture: wide sunlit ivory limestone interior, calm left 60%, macro cropped unmarked gold bevel nestled upper-right in travertine, no invented markings, no gradients or floating product. Display at 65% opacity over ivory to maintain copy contrast.

Official/dealer images were used as visual references only; original downloaded reference files are temporary and not newly redistributed as standalone assets. Generated scenes carry no assertion of affiliation, certification, stock or manufacturing location.

## Final manufacturer refinement
- Section architecture photo is no longer referenced or loaded; retained source asset only as history.
- `*-logo-transparent.webp`: non-generative alpha-only removal of exterior near-white backgrounds from authentic original logos. Lossless WebP, original dimensions and foreground colors retained; original logo files unchanged. No AI logo recreation.
- `public/images/flags/{de,ch,at,gb,us}.svg`: https://github.com/lipis/flag-icons/tree/main/flags/4x3 ; MIT license stored alongside.
- `public/images/manufacturers/engelhard-craftsmanship.webp`: built-in imagegen, generic editorial craft illustration, not an Engelhard product or facility. Prompt: “Photorealistic neutral editorial craftsmanship still life, landscape 1536x1024. Close view of traditional wooden-handled engraving tools and a brass jeweller's loupe resting on warm sand linen on an understated workbench. Warm natural light, restrained espresso and ivory palette, shallow photographic depth. No bullion, no coins, no gold or silver products, no branding, no lettering, no people, no factory or headquarters. This is an anonymous craftsmanship illustration for a manufacturer heritage card. Nothing presented for sale. No decorative architecture.”

## Gold through the ages (2026-12-01)

Five new imagegen editorial master scenes; fifteen optimized local WebP derivatives in `public/images/history/{ancient,roman,medieval,modern-era,contemporary}/`. Each scene provides desktop macro (1440×960), support (1200×700), and mobile (720×600) intentional crops. Combined 1,940,974 bytes. The same coherent scene supports macro and lower photo roles as authorized in the brief.

Shared generation direction: photorealistic 3:2 private museum, warm grazing light, espresso shadows, tactile worn gold, centered object suitable for mobile crop, no UI/text overlays, no vault/travertine/particles; preserve referenced designs and inscriptions, invent no serials. Scene prompts:
- Ancient: plain hammered gold collar and beads on brown linen/basalt; technique-inspired interpretation, not an identified Egyptian artifact.
- Roman: Augustus aureus with verified profile/AVGVSTVS and Victory/bull reverse, grounded on worn basalt. Reference: NYU ISAW/BnF I,977, 19 BCE.
- Medieval: Florence lily/John the Baptist florins in an aged walnut/linen tray; Bundesbank 1318/1319 reference.
- Modern: George III 1817 sovereign against a closed unmarked leather folio, Royal Mint Museum reference; folio is a staging prop.
- Contemporary: single intact C. Hafner 100g package on dark walnut/suede, based on original local `products/gold-100g.png`, with no additional invented marks.

Full source URLs, attribution and illustration limitations: `docs/gold-history-sources.md`. Generated scenes are not original commerce photography or authenticated museum-object images. Reference originals remain outside the repository; no reuse license is asserted for them.

## Private client service — 2026-12-01
- Local outputs: `public/images/editorial/private-client-service/conversation-{desktop,mobile}.webp`.
- Source: dedicated built-in imagegen output `exec-23f8e782-2761-43e3-917f-4521aa5a638a.png`; resized/compressed locally. Not a company photo or employee portrait.
- Prompt: natural candid consultation, customer in cream jacket on left, understated professional male on right, walnut desk and shelves, ivory curtains and soft daylight, medium-wide framing with both heads and anatomically realistic resting hands visible, notebook/water/coffee, no logos/text/branding, no money or gold packshots, no camera gaze or handshake. Neutral Private Vault warm tones. Independent photograph, no baked UI.
- Generated folder and all objects unbranded. No fictional Zlatni Standard mark used. Native original site logo untouched.

## Investment Journal editorial images — 2026-12-01
Generated with built-in imagegen, optimized as local WebP. No actual manufacturer/product representation.
- `public/images/blog/global-research.webp`: photorealistic warm espresso library, bronze globe on right, books and negative space on left; no readable labels, charts, financial figures, logos or UI.
- `public/images/blog/coin-detail.webp`: close oblique editorial view of unmarked gold rounds on linen/walnut, authentic metallic texture and reeded rims; no invented coin inscriptions, branding or financial data.
- `public/images/blog/private-research.webp`: photorealistic warm research desk with blank cream notebook, fountain pen, brass magnifier, closed walnut presentation case, blurred books; no text, numbers, charts, logos or packshots.
These are editorial interpretations, not commerce images. Original article content and links: docs/investment-journal.md.

## Store locator (2026-12-01)
No generated imagery or store photography. Existing logo-original.png remains unchanged in the map nameplate. The neutral location pin is a geometric UI symbol, not recreated branding. Local Private Vault vector style derives from OpenFreeMap Positron; live vector data/fonts and visible OpenFreeMap/OpenMapTiles/OSM attribution remain provider-owned. See docs/store-locator.md for source links and terms.

## Newsletter macro gold — 2026-12-01
- Local asset: `public/images/newsletter/gold-relief.png` (2172 × 724).
- Generated with built-in imagegen; original output `~/.codex/generated_images/01a2290c-322a-7c21-b278-e10c17e7895d/exec-4c31dea7-6de0-4629-9f08-63a242a82ebc.png`.
- Editorial interpretation of sculptural gold, not an authenticated artifact, catalog product or brand. Empty alt as decorative background; actual headings and form are HTML.
- Prompt: Create a photorealistic luxury editorial website background, panoramic 3:1. Private Vault art direction. Left third extreme macro of sculptural gold relief: a cropped classical face and laurel craftsmanship, tactile fine engraved metal, not an identifiable historical coin or catalog product, no inscriptions, no lettering, no logo. Warm directional amber light, deep espresso natural shadows. Right two thirds quiet very dark espresso #191512 negative space for HTML typography. Along the lower edge a single elegant organic folded sheet of real gold, low sweeping undulation from left to right, softly lit edge, not a vector wave, not a glowing graphic. Bottom edge fades naturally to nearly solid #191512 so it joins a footer. No text, no UI, no particles, no vault, no bars, no packaging, no gradients drawn as graphics. Museum-quality macro photography, restrained sophisticated material realism.

## Gold Gallery category — 2026-12-01
- `public/images/category/plates-hero.webp` and `plates-hero-mobile.webp`: built-in imagegen editorial composition; source `/home/tijana/.codex/generated_images/01a2290c-322a-7c21-b278-e10c17e7895d/exec-e1b00d1d-ec2e-43e3-a5d5-6a92e5c72dad.png`. Input: original `public/images/products/gold-10g.webp`. Output encoded as WebP, mobile crop retained. Generated image is editorial interpretation, never product photography or proof of stock.
- Prompt: Use case compositing. Premium editorial category hero photograph 3:1 landscape. Supplied authentic C. Hafner 10 gram protective package as exact product reference; preserve printed artwork and proportions, do not invent text or serials. Product naturally standing leaning gently on pale limestone on right third, directional soft daylight, subtle espresso shadows, neutral warm ivory palette, museum-quality close-up photography. Left half quiet light ivory negative space for HTML copy. Entire packaging visible. No olive branches, additional products, text or UI. Modestly sized and naturally grounded.
- `catalog-0.png` through `catalog-12.png`: original production catalog images; exact source URLs and product mappings in `docs/category/listing-products.json`. Optimized `.webp` variants trim exterior whitespace only after compositing transparency on white; no product artwork, proportions or colors changed. Full originals remain for Quick Buy and provenance. Existing approved homepage assets are unchanged.

## Category Phase 01 — Private Vault / Gold Gallery 2.0 (2026-12-01)
Built-in imagegen produced two dedicated editorial interpretations, optimized locally to WebP. They do not replace commerce photos, verify markings or imply availability. Reference: original `public/images/category/catalog-11.webp` (C. Hafner 10 g). Original branding remains unchanged. The generated package details require review before production advertising; no financial data was taken from generated images.

- `public/images/category/plates-vault-desktop.webp` — 2172×724. Prompt: “Use case: ads-marketing. New ultra-wide 3:1 luxury editorial campaign photograph. Authentic C. Hafner packaged minted gold bar reference; preserve shape and markings, no new serials or text. One packaged bar on the right, roughly 52% frame height, around 80% across; optional unmarked bar flat nearby. Deep espresso/vault honed natural stone, brushed bronze, believable contact shadows, warm directional studio light, realistic reflections. Calm left 57% negative space. Full intact package within frame. No vault, olive branches, beige travertine, particles, glow, giant packshot, UI, watermark or fictional packaging.”
- `public/images/category/plates-vault-mobile.webp` — 900×600. Prompt: “Use case: ads-marketing. New dedicated compact landscape 3:2 companion to dark espresso fine-jewelry campaign. Authentic C. Hafner 10 g packaged bar reference, preserving front markings without added numbers. Upright slightly leaning packaged bar center-right around 55% frame height, plain unmarked bar in foreground. Dark espresso honed marble, brushed bronze tabletop, warm raking light, natural shadows. Top 20% calm near-black to flow beneath HTML copy. Objects middle/lower area, all packaging intact. Different camera angle; no UI, fictional markings, vault, particles, beige travertine, olive branches, glow.”
- Weight navigation reuses original 0.5/1/2/5/10 g images `catalog-0/2/4/9/11.webp`. These are denomination-specific original photographs, not asserted physical-size comparisons.
- `public/images/category/weight-20g.webp` — original C. Hafner 20 g photograph from https://investiciono-zlato.rs/media/catalog/product/cache/6d3a5fe610d2cbee1e55df8c77d0f7b1/c/h/chaf_20g_feingoldbarren_vs_pk_druck_5_2.png, verified on https://investiciono-zlato.rs/zlatne-plocice/zlatna-plocica-20g.html. Exterior whitespace trimmed, package intact, WebP encoding only. Used as category navigation imagery, not added to the local commerce registry or stock snapshot.
- Manufacturer navigation reuses approved original transparent C. Hafner and Argor-Heraeus logo files from homepage data, with no recoloring.

## Category denomination navigation — 2026-12-01
`public/images/category/weights/{all,0-5g,1g,2g,5g,10g,20g}.svg` are original code-crafted transparent decorative illustrations, authorized by the category navigation refinement request. Shared bevels, muted metallic gradients and contact shadows; no brands or inscriptions. Progressive visual sizes do not represent verified physical dimensions and these are not commerce photographs. No image generation prompt or external source was used. Existing authentic manufacturer logos remain unchanged.

## High-End Commerce category environments — 2026-12-02

Built-in imagegen produced five local editorial scenes in `public/images/category/commerce/`; product imagery remains original catalog photography. Preparation and source/crop mapping: `docs/category/high-end-commerce/README.md` and `product-assets.json`. Reproduction script: `scripts/prepare-category-assets.mjs` (SHARP_MODULE points to installed sharp; no production dependency added).

Prompt briefs: (1) Empty espresso limestone tabletop, lower fifth ground plane, textured warm charcoal mineral wall, directional upper-left light, no products/logos/text. (2) Matching empty muted champagne limestone studio, same product contact plane, soft upper-left light. (3) Wide 3:1 dark architectural category hero, left 55% negative space, right mineral wall and restrained bronze edge, stone floor below 60%, no product or markings. (4) Dedicated mobile dark stone tabletop, warm right light and bronze edge, empty lower-third floor. (5) Wide dark editorial buying guide scene, unmarked gold material and blank cream paper on left third, dark negative space on right; no branding, fictional inscriptions, charts or promises. Mobile guide derivative crops the left 1000×724 region of its 2172×724 source.

Generation source filenames are recorded in the preparation script. All final WebPs are local. Generated environments must never substitute for actual catalog packshots. Browser integration verification is still pending due to a tool policy block.

## Category alternate photography — 2026-12-03

Thirteen additional original product-gallery photographs were fetched from their respective production product pages for category image hover. Exact per-product source URLs are archived in `docs/category/alternate-images.json`; runtime mapping lives in `src/data/category/alternate-images.json`. Local WebPs retain the complete source composition, resized to at most 500px, without background extraction or invented reverse views. The second original gallery image is used (some are alternate packaging views rather than reverse sides). Hover and keyboard focus crossfade between photos; touch retains the first image and Quick Buy access. Reduced motion removes the transition. A contact sheet of all thirteen downloaded assets was inspected.

### Private Showroom product photography (3 December 2026)
Original front/reverse assets for C. Hafner 10 g, Argor-Heraeus 1 g, Franc Jozef ducat and Engelhard silver 10 oz are stored in `public/images/product-detail`. Exact media source URLs and original dimensions are retained in `src/data/product/details.json` and the public-source audits in `docs/product`. Full originals are 342–500 px despite the source gallery's full-image designation. Optimized WebP and alpha-only exterior studio derivatives preserve original product RGB and markings; `scripts/prepare-product-detail-assets.mjs` reproduces the alpha preparation. No AI replacement photographs or invented macro details. The existing local unbranded `category/commerce/stone-espresso.webp` supplies the editorial background, not a product authenticity claim.

## PDP Phase 02 — neutral material editorial, 2026-12-03

- `public/images/product/editorial/material-desktop.webp` and `material-mobile.webp`: new AI editorial material illustration, generated with the built-in imagegen tool. Source output `exec-14000820-6126-42d6-a700-527410b38367.png`; optimized local WebP desktop and dedicated mobile crop. Not a catalog product, certificate or manufacturer process photograph.
- Prompt: photorealistic extreme macro of an unmarked softly curved gold surface, fine brushed grain and cast edge, one broad restrained warm reflection, deep espresso shadows, diagonal material composition. No identifiable product shape, packaging, factory, engravings, serials, logos, text, stone pedestal, particles, flares or artificial streaks.
- Reused `manufacturers/engelhard-craftsmanship.webp` as neutral illustrated gravers' tools for manufacturer stories and the silver editorial. It does not depict any named manufacturer's facility or actual production. Existing source/prompt attribution remains valid. Original product gallery and commerce photos unchanged.
- Existing blog illustrations and authentic transparent logos reused unchanged. No essential hotlinks or generated replacement product photographs.
