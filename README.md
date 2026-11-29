# Zlatni Standard — The Private Vault

Interactive design prototype for a future Magento 2 Hyvä theme. React 19, Vite, TypeScript, Tailwind CSS 4, Lucide icons. No backend or real checkout.

## Development

Node.js 22 recommended.

```sh
npm ci
npm run dev
npm run build
npm run typecheck
npm test
npm run preview
```

The dev server uses port 5173 by default. The production output is `dist/`.

## Implemented

Responsive transparent/sticky header, original branding, full gold mega menu, silver feature menu, informational menu, hierarchical mobile drawer, searchable local product selection, account links, demo cart with quantity/removal, four-scene editorial slider, independent trust bar and next-section introduction.

Edit `src/data/slides.ts` for promotional content/media, `src/data/navigation.ts` for category hierarchy and `src/data/products.ts` for local suggestions. All category, account and contact links lead to the official site. No purchase is submitted by the prototype. Cart state is intentionally session-local and resets on reload. No market prices are invented. The optional demo snapshot age is derived from its local timestamp and explicitly labeled Demo.

## Slider behavior

Images crossfade over 1.2 seconds, text reveals over 0.85 seconds, backgrounds scale only 3.5%. Intervals are 11–12 seconds. Hover/focus temporarily pause; manual navigation/swipe persistently pauses until Play. A focused Play control still respects focus pause; move focus out to resume. Reduced motion disables autoplay, videos and transitions. Hidden tabs and open menus/dialogs suspend playback. Left/right keys work inside the slider; vertical gestures remain normal page scrolling.

Only visited slide images mount. Only an active slide's applicable desktop/mobile video mounts; poster images remain beneath it if playback fails. Initial delivery uses generated stills, not video. First desktop/mobile images are conditionally preloaded. All fonts/media are local.

See [design system](docs/design-system.md), [assets and research](docs/assets.md), [Hyvä migration](docs/hyva-migration.md), and [QA](docs/qa.md).
