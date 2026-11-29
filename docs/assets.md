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

The source homepage navigation HTML supplied all category paths in navigation.ts. Silver's existing navigation has no nested categories; no hierarchy was invented. Live homepage lists Belgrade, Novi Sad and Niš branches and LBMA refinery products. Trust copy refers to products/refineries, not retailer certification. Unverified discretion claims were replaced with neutral quality language. No fabricated price freshness, prices, discounts or returns are shown.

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
