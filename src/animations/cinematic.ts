import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

// DOM-only animation functions can be called from Alpine init/destroy in Hyvä.
export function revealScene(element: HTMLElement, reduced: boolean) {
  if (reduced) return () => {};
  const context = gsap.context(() => {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .fromTo(
        ".scene-eyebrow",
        { opacity: 0 },
        { opacity: 1, duration: 0.55 },
        0.08,
      )
      .fromTo(
        ".headline-ink",
        { yPercent: 108, opacity: 0.2 },
        { yPercent: 0, opacity: 1, duration: 0.92, stagger: 0.035 },
        0.12,
      )
      .fromTo(
        ".scene-description",
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        0.3,
      )
      .fromTo(
        ".scene-actions",
        { y: 8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65 },
        0.43,
      );
  }, element);
  return () => context.revert();
}
export function revealHeroChrome(element: HTMLElement, reduced: boolean) {
  if (reduced) return () => {};
  const context = gsap.context(() => {
    gsap.fromTo(
      "[data-hero-chrome]",
      { opacity: 0, y: 5 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay: 0.65,
        stagger: 0.1,
        ease: "power2.out",
      },
    );
  }, element);
  return () => context.revert();
}
export function createHeroParallax(element: HTMLElement, reduced: boolean) {
  if (reduced) return () => {};
  const context = gsap.context(() => {
    gsap.to(element, {
      "--hero-offset": "28px",
      "--copy-offset": "-12px",
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start: "top top",
        end: "bottom top",
        scrub: 0.45,
      },
    });
  }, element);
  return () => context.revert();
}
