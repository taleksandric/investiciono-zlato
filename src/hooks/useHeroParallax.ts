import { useEffect, useRef } from "react";
/** Passive, bounded scroll motion; the same listener can live in Alpine init/destroy. */
export function useHeroParallax(reduced: boolean) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      element.style.setProperty(
        "--hero-offset",
        `${reduced ? 0 : Math.min(24, Math.max(0, -element.getBoundingClientRect().top) * 0.045)}px`,
      );
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);
  return ref;
}
