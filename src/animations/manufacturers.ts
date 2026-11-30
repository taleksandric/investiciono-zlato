import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function revealManufacturers(root: HTMLElement, reduced: boolean) {
  if (reduced) return () => {};
  const ctx = gsap.context(() => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 82%",
          toggleActions: "play none none none",
        },
        defaults: { ease: "power2.out" },
      })
      .from("[data-house-heading]", {
        yPercent: 100,
        opacity: 0,
        duration: 0.9,
      })
      .from("[data-house-copy]", { y: 10, opacity: 0, duration: 0.7 }, 0.15)
      .from(
        "[data-house-card]",
        { y: 18, opacity: 0, duration: 0.7, stagger: 0.06 },
        0.25,
      )
      .from(
        "[data-house-photo]",
        { clipPath: "inset(0 0 100% 0)", duration: 1, stagger: 0.05 },
        0.35,
      );
  }, root);
  return () => ctx.revert();
}
