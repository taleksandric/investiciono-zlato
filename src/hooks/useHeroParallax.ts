import { useLayoutEffect, useRef } from "react";
import { createHeroParallax, revealHeroChrome } from "../animations/cinematic";
export function useHeroParallax(reduced: boolean) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!ref.current) return;
    const stopParallax = createHeroParallax(ref.current, reduced);
    const stopEntrance = revealHeroChrome(ref.current, reduced);
    return () => {
      stopParallax();
      stopEntrance();
    };
  }, [reduced]);
  return ref;
}
