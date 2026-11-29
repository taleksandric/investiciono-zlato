# Trust & Heritage implementation

One persistent Three.js geometry rotates with scroll; no photograph swapping, interpolation or crossfade masquerading as rotation. Front face markings use the unchanged original catalog image; back and proportions are editorial approximations, explicitly labeled. Reference photos are only art direction.

`src/data/heritage.ts` owns semantic content; `TrustHeritage.tsx` handles lazy intersection loading and lifecycle; `src/animations/heritage/scene.ts` is framework-independent rendering. Future Hyvä can call the same scene factory from Alpine and pass normalized scroll progress. No commerce API or new route introduced. Market section remains commented out as requested.

Performance: Three.js is dynamically imported near section entry, separate ~140KB gzip chunk (Vite reports >500KB uncompressed warning); device pixel ratio capped1.5, small procedural environment, no continuous render loop. Scroll requests coalesce in animation frames, hidden document/out-of-view updates stop. Resize observer sizes camera/canvas. Disposal releases geometry/materials/textures/context and listeners. Reduced-motion renders one fixed angle without extended scroll section. Original catalog fallback on unsupported WebGL/loading failure. No subscriptions.

Limitations: source face photo is342px, so this is an editorial WebGL prototype rather than a high-resolution photogrammetric product scan. Production closeups need manufacturer-authorized high-resolution textures/CAD and verified rear markings. No serial invented.

## Verification

Build, lint, typecheck and existing behavioral tests passed. Browser inspected1920/1440/1280/1024/768/430/390/375 widths: no horizontal overflow, canvas remains mounted. Desktop and390px mobile visually inspected and screenshots saved. Scroll changed the same model's recorded angle from4.116 to5.933radians; no image replacements. Browser console showed no errors/warnings. Physical-device touch, OS reduced-motion toggle and GPU context-loss recovery were not tested. The >500KB uncompressed async chunk warning remains; deferred gzip payload is approximately140KB.

## Collections and permanent design update — 2026-11-29

Homepage order is hero/trust bar, Explore Collections, Trust & Heritage. The postponed market section is not mounted and reserves no space. Section introductions use a compact vertical flow without decorative eyebrow rules or forced headline breaks. Meaningful text/interactive columns remain permitted.

Collections has five locally stored editorial images (see assets.md and collection-asset-prompts.json), a five-column desktop gallery, and a native horizontally scrollable, snapping mobile gallery. GSAP entrance animations have cleanup and reduced-motion handling. Category URLs reuse the verified catalog destinations.

Validation: build, ESLint, TypeScript and all four existing test suites passed. DOM layout checks at 1920, 1440, 1280, 1024, 768, 430, 390 and 375 px found no page horizontal overflow; gallery scrolling is contained. Desktop and 375 px layouts were visually inspected; keyboard focus on the last mobile category scrolled it into view. Screenshots: collections-desktop.png and collections-mobile.png. Physical touchscreen gestures and an OS-level reduced-motion toggle were not exercised. Vite reports the existing deferred Three.js scene chunk above 500 kB (140 kB gzip).
