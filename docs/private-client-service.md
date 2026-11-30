# Private client service — 2026-12-01

Owner-requested new commercial feature after GoldThroughTheAges. The supplied copy is new complementary marketing; no original homepage prose was replaced or duplicated. Consultation booking is a proposal requiring client approval, not an existing scheduling service.

## Verified official sources
- https://investiciono-zlato.rs/contact — checked 2026-12-01: main telephone +381 63 7709 128; Beograd, Balkanska 2; Novi Sad, Radnička 21; Niš, Blagoja Parovića 1L, ulaz B/IX. Official page requests advance notice of visits. No appointment slots are invented.
- https://investiciono-zlato.rs/pravila-privatnosti — existing legal destination, linked unchanged. Prototype notice describes local behavior only; does not replace or invent legal policy.
- https://investiciono-zlato.rs/veleprodaja — existing wholesale destination retained in navigation. Large-purchase assistance is not a claim about discounts or stock.
- Homepage source archive/mapping reviewed: H1/P2 office announcement, contact CTAs, footer contacts and H21 contact utility. Those deferred blocks remain deferred; this new service is not their replacement.

## Architecture and privacy
Single App overlay state + existing Header/Panel native dialog; consultation content uses the same focus containment, backdrop, scroll lock, Escape and restoration. Added select/textarea to shared keyboard containment. No second dialog, CRM, endpoint, analytics, persistence or actual request. Closing unmounts the form, successful demonstration clears all values. Visit method requires a verified branch and phone or email for future coordination. Budget/message optional. Validation is portable pure JS.

Future Hyvä integration: server-render CMS copy in PHTML; Alpine state and portable DOM motion; Magento form-key/CSRF, server-side validation, rate limiting and approved abuse prevention; explicit service ownership and routing, privacy/legal review including retention and recipients, success only after confirmed delivery. No API credentials in frontend. Confirm contact details again before release. Real appointment availability requires a separate approved service; current UI promises none.

## Assets and motion
Dedicated AI editorial photograph: conversation-desktop.webp (1536×1024), responsive conversation-mobile.webp (900×600), local WebP, lazy loaded with intrinsic dimensions. People/office are illustrative, not employees or premises; unbranded objects. Mobile preserves both subjects in a 3:2 frame. Accessible alt explicitly identifies illustration.

Desktop 45/55 editorial composition; mobile introduction → photo → benefits → actions. Lucide MessagesSquare, ShieldCheck, Handshake at 40px. No pinned animation: 1.4s curtain, masked heading, copy entrance, 100ms row stagger, 1.5% photo parallax, 6px arrow hover, scoped 450ms shared-panel motion. Reduced motion skips cinematic effects. Content remains visible without initialization.

## Verification
- Build, ESLint, TypeScript and all eight test files pass. Existing Vite advisory remains for the lazy Three.js chunk (>500kB); no new heavy dependency.
- Browser review at widths 375, 390, 430, 768, 1024, 1440 and 1920. Checked horizontal overflow and loaded responsive assets. Below 1280, stacked composition preserves both subjects; desktop photo focus shifted to protect the representative's face.
- Browser: empty submission shows name/phone errors; valid email demonstration reaches explicit non-submission confirmation; visit mode offers the three verified addresses and requires contact; Escape closes, restores CTA focus and removes body scroll lock. Full-width mobile form and scrollable content reviewed. Reduced-motion branch implemented; OS preference emulation was not performed in this pass.
- Images total approximately 208KB, lazy responsive WebP. Local review server: port 4174 (4173 already occupied).
