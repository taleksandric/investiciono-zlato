# Category Phase 01 — The Gold Gallery 2.0

Implemented 1 December 2026, on the existing `/zlatne-plocice.html` route. Scope is limited to breadcrumbs, hero, weight/manufacturer navigation and their entrance/hover effects. Earlier browsing/card refinements were preserved in separate commit `4b9db72` before this phase; this phase does not redesign cards, toolbar, drawers, investment view, lower prose, articles, FAQ, footer, header or homepage.

## Composition and assets
- Compact 370px desktop vault hero with an integrated original H1 and verbatim introductory paragraph. The archived source capitalization “Zlatne Pločice” is retained; no forced line break or extra H1.
- Dedicated 2172×724 desktop and 900×600 mobile WebP campaign interpretations. Desktop scene width is capped so a wide viewport never enlarges/crops the package; a photographic mask joins the scene to the vault surface. Mobile uses its own frame below the copy. Tablet masks keep the composition integrated without cutting the package.
- Porcelain navigation with six original denomination-specific images and semantic category links, plus an explicit parent all-weights state. Images communicate denominations, not verified physical-size ratios. Mobile uses native horizontal scrolling and scroll snap, no autoplay. Route-selected items are centered within the rail on entry without scrolling the page.
- Two left-aligned manufacturer anchors with original transparent logos, optically sized. They remain SEO collection links, not a second local brand filter.
- GSAP curtain, masked H1, breadcrumb/eyebrow/copy entrance, gentle whole-image scale and 65ms weight stagger. Hover moves image/arrow only. All motion is scoped and reverted; reduced motion leaves content static. No pinning or scroll interception, and no new dependency.
- Full prompts, original source URLs and output paths are in `docs/assets.md`. The 20g image is navigation-only and does not alter the 13-product catalog, prices or availability.

## Verification
Production build, ESLint, TypeScript and all 13 Node test files pass. Category tests additionally cover all six local image assets, original destinations, parent/child selection and omission of irrelevant navigation. Existing tests preserve H1/intro/lower SEO content and filtering/pricing behavior. Existing large-chunk warnings for other site modules remain.

Individually reviewed screenshots: `1920.png`, `1440.png`, `1280.png`, `1024.png`, `768.png`, `430.png`, `390.png`, `375.png`. Corrected initial wide-desktop crop, tablet image edge, 768px weight wrapping, 20g exterior whitespace and mobile scroll padding before final capture. All widths have one H1, no page overflow and the viewport-appropriate hero image (see `measurements.json`). Desktop hero is 370px; the first product begins at y=995, about 95px below a 900px viewport. Mobile hero is content-driven around 520–546px with the entire original paragraph.

Browser regression checks: manufacturer filter returns four Argor products and reset restores 13; Quick Buy opens and hands off to the shared cart; temporary test item added and removed; wishlist and comparison toggle and restore; gallery/investment switch maintains results; keyboard Tab follows real weight anchors. Existing personal wishlist state was preserved. CSS/GSAP reduced-motion branches reviewed, but OS-level reduced-motion emulation and production no-JS SEO migration were not performed. Generated markings remain editorial and require production-ad review, as documented in asset provenance.

This phase stops at the upper-category boundary. Later sections require separate visual approval.
