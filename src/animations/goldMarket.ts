import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function animateGoldMarket(element: HTMLElement, reduced: boolean) {
  if (reduced) return () => {};
  const context = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: element, start: "top 82%", once: true },
      defaults: { ease: "power3.out" },
    });
    tl.from("[data-market-eyebrow]", { opacity: 0, y: 5, duration: 0.55 }, 0)
      .from(
        "[data-market-heading]",
        { yPercent: 115, opacity: 0, duration: 0.9, stagger: 0.08 },
        0.06,
      )
      .from("[data-market-quote]", { opacity: 0, y: 10, duration: 0.65 }, 0.22)
      .from("[data-market-photo]", { opacity: 0, y: 18, duration: 1 }, 0.25)
      .from("[data-market-support]", { opacity: 0, y: 6, duration: 0.6 }, 0.6);
  }, element);
  return () => context.revert();
}

// Visual entrance only; no market calculations or data mutation.
export function animateChartEntrance(element: HTMLElement, reduced: boolean) {
  if (reduced) return () => {};
  const context = gsap.context(() => {
    gsap
      .timeline({
        scrollTrigger: { trigger: element, start: "top 85%", once: true },
      })
      .from("[data-market-grid]", { opacity: 0, duration: 0.6 })
      .fromTo(
        "[data-market-line]",
        { strokeDasharray: 1, strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" },
        0.15,
      )
      .from("[data-market-area]", { opacity: 0, duration: 0.8 }, 0.8);
  }, element);
  return () => context.revert();
}
