# Verification — 29 November 2026

## Automated

- Production build: `npm run build` passes (TypeScript + Vite).
- Strict type check: `npm run typecheck` passes.
- `npm test`: framework-independent navigation wraparound, pause/resume clock accumulation, duration completion/capped progress, horizontal swipe intent vs vertical scrolling/taps.
- `git diff --check`: clean.
- npm installation audit: no reported vulnerabilities.
- Production JS approximately 80 KB gzip; CSS approximately 6 KB gzip. Eight hero WebP files total approximately 824 KB. Only the first viewport-specific hero image loads initially; unseen scenes defer image requests.

## Browser verification

Used the Codex in-app Chromium browser against Vite dev and the production preview on port 4173.

- Examined layouts at 1920, 1440, 1280, 1024, 768, 430, 390, and 375 pixels. DOM scroll-width measurements showed no horizontal overflow at these widths.
- Inspected all four mobile scenes, dedicated portrait asset selection, readable copy, fixed scene height, and independent trust bar. Refined imagery positioning and removed the optional secondary CTA from the first-investment slide to protect the product composition.
- Desktop gold mega menu includes all weight links; keyboard opening and Escape closing verified.
- Mobile navigation drilled through investment gold → gold plates → weight categories; back navigation and Escape verified.
- Search input filtering verified with “srebrna”; one silver product returned. Adding to demo cart, increasing quantity from 1 to 2, removing the product and empty-cart state verified.
- Account entry exposes official login/registration links; Escape returns focus to the header control.
- Scene next/previous, named selection, arrow-key navigation and persistent manual pause verified. Automatic transition from gold to silver observed in the production preview.
- Production-preview console had no errors/warnings. Development hot-reload briefly produced stale dependency errors while npm updated; final checks use the independently built production bundle.

## Limits

- Physical touch-device swipe and OS-level reduced-motion switching were not exercised in this browser environment. Swipe recognition has unit coverage; reduced-motion handling was reviewed in code/CSS.
- No video files are supplied; video source selection, active-only mounting, muted/playsInline and poster fallback are implemented, but playback needs browser verification with final approved clips.
- Generated scenes use authentic catalog references but remain editorial interpretations; engraving fidelity should be approved before commercial deployment. Original product thumbnails and logo are untouched.
- No backend, authentication, checkout, real price feed, or production Magento integration is implemented. Mock snapshot age is explicitly labeled Demo and contains no financial prices.
