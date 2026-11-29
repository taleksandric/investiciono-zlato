# Magento 2 Hyvä migration

1. Map `HeroSlide` to Magento promotional banner fields. Store desktop/mobile media, posters, optional video URLs, text, links, duration, overlays, alignment and navigation labels independently. Escape all text/attributes and validate media/link URLs server-side. Do not permit arbitrary merchant-supplied CSS for overlays; map approved overlay presets.
2. Extract semantic JSX markup into PHTML; retain Tailwind token names and explicit utility classes in the Hyvä build's content scan.
3. Move `wrapIndex`, `advanceClock`, and `swipeDirection` unchanged into an Alpine component. Map React state to Alpine properties and effects to init/destroy event listeners. Preserve all pause reasons and elapsed-time accumulation.
4. Render only active/previous scenes and lazily activate media sources. Maintain `inert` and `aria-hidden` on inactive content, live announcements only during manual use, and motion preference listeners.
5. Replace local product/cart state with Magento sections/private content. Connect search to existing Magento search and account/cart controls to Hyvä native functionality. Do not expose mock cart behavior in production.
6. Category links are verified absolute source-site URLs; resolve store-aware Magento category/customer URLs in PHTML instead of copying a staging host.
7. Replace native React-mounted dialogs with equivalent native `<dialog>` or Hyvä modal utilities, preserving focus restoration, initial focus, Escape, backdrop dismissal and scroll lock.
8. Media are AI-assisted editorial interpretations of catalog reference photography. Brand/product approval of engraving fidelity is required before using them as commercial product-identification photography. Original catalog thumbnails remain untouched.

No React runtime or carousel library is needed in the migrated theme. The refinement uses GSAP/ScrollTrigger through DOM-only helpers in src/animations/cinematic.ts; these can be retained in Alpine init/destroy, or ported to native animation equivalents while preserving cleanup and reduced-motion behavior. Video fields are supported but no generated videos are delivered. Real video playback/network error behavior needs revalidation when approved clips are supplied.
