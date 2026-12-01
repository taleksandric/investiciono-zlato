# Store locator — 2026-12-01

The new section follows Investment Journal; earlier sections are unchanged. Owner-supplied introduction is new marketing copy. Addresses and contact information come from https://investiciono-zlato.rs/contact. The reference image is art direction, not an address or hours source.

## Verified locations
- Beograd: Balkanska 2, 11000; +381 11 7709 128, +381 63 7709 128. Coordinates 20.4594291,44.8125103 identify the address building, OSM way 392696979 (https://www.openstreetmap.org/way/392696979).
- Novi Sad: Radnička 21, 21101; +381 64 7709 128. Coordinates 19.84857,45.24938 are published by https://investiciono-zlato.rs/investiciono-zlato-novi-sad.
- Niš: Blagoja Parovića 1L, ulaz B/IX, 18000; +381 64 181 1000. Coordinates 21.913178,43.3249385 identify house 1L, OSM node 11045510284 (https://www.openstreetmap.org/node/11045510284).
- Shared contact-page email: internet.prodavnica@zlatnistandard.rs. It is not represented as a branch-specific mailbox.

Coordinates locate buildings, not verified suite or garage entrances. Directions use the complete street address. BG/Niš geocoding was a one-time identified Nominatim lookup, with no application geocoding requests; OSM attribution is retained. No visitor geolocation is requested.

Contact lists weekdays 09:00–17:00 and Saturdays by arrangement. The dedicated Novi Sad page instead says weekends/holidays closed and gives a different phone. Contact-page phone remains primary; Saturday status for Novi Sad is unknown and visitors are asked to call. Sunday hours are unpublished. Status uses Europe/Belgrade, including DST, and says “po redovnom rasporedu”; holiday exceptions require confirmation. Resolve conflicting official information with the client before production.

## Provider and licensing
MapLibre GL JS 6.20 (BSD-3-Clause) is loaded only near the section. Its worker is bundled locally with Vite. OpenFreeMap supplies actual vector tiles and fonts, using a locally customized Positron-derived style. Provider URLs and attribution live in src/data/mapProvider.ts; style JSON is independent of React.

Reviewed https://openfreemap.org/, https://openfreemap.org/quick_start/ and https://openfreemap.org/tos/ on 2026-12-01. Public service permits commercial use without registration/API keys and states no request/map-view limits. Service is provided as-is, without an SLA, and may change or cease. Production must review current terms and decide on hosted/self-hosted support. No subscription, paid account or offline tile archive was created. Keep visible OpenFreeMap/OpenMapTiles/OpenStreetMap attribution. OSM data is ODbL; review https://www.openstreetmap.org/copyright. Nominatim policy: https://operations.osmfoundation.org/policies/nominatim/.

## Portability and behavior
src/data/storeLocations.ts is the content source. src/utils/openingHours.ts, mapCamera.ts and locationMap.ts are independent of React/GSAP. One map instance persists through city changes; stop/flyTo implements latest-selection-wins, with 2300ms desktop and 1900ms narrow map flights, 800ms recenter, jumpTo for reduced motion. MapLibre owns geographic transforms; only the inner marker animates on arrival. Zoom controls and recenter never request location. Wheel zoom is disabled; cooperative touch gestures preserve ordinary page scrolling.

Map loading/error/retry does not remove contact information or directions. Worker, runtime and CSS are deferred; pixel ratio is capped at 2, tile cache bounded, observers/listeners/map disposed on unmount. All three address panels render in HTML, with native city buttons switching their visibility. Future Hyvä integration should render data and contact links server-side in PHTML/CMS and initialize the standalone map adapter through Alpine. Do not replace existing Magento routes or metadata.

The archived homepage office-opening announcement H1/P2 still requires manual freshness/claims review. This new introduction does not silently approve deletion of that copy or resolve deferred footer/legal content.

## Verification
Production build, ESLint, TypeScript and all 10 Node test files pass. Added cases cover Belgrade timezone/DST, exact closing boundary, unknown/appointment weekends, overnight hours, camera cancellation/reduced motion, and address-based directions. Browser checks covered actual rendered BG/NS/Niš maps, rapid selection, zoom/recenter, keyboard city activation, page scroll over map, and responsive section overflow at 375,390,430,768,1024,1280,1440,1920. Mobile map is 330px, tablet 400px, desktop 650px. Browser worker failure exercised the fallback during development and was fixed by bundling the worker explicitly. Physical two-finger gestures and reduced-motion browser emulation were not exercised; reduced camera behavior is unit-tested. Vite retains a bundle-size warning: the map runtime (~306KB gzip plus worker) is isolated and lazy-loaded, not an initial homepage dependency.
