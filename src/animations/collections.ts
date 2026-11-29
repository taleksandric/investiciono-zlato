import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function revealCollections(root: HTMLElement, reduced: boolean) {
  if (reduced) return () => {};
  const ctx = gsap.context(() => {
    gsap
      .timeline({
        scrollTrigger: { trigger: root, start: "top 85%", once: true },
        defaults: { ease: "power3.out" },
      })
      .from("[data-collection-eyebrow]", { opacity: 0, duration: 0.45 }, 0)
      .from(
        "[data-collection-heading]",
        { yPercent: 105, opacity: 0, duration: 0.8 },
        0.05,
      )
      .from(
        "[data-collection-copy]",
        { y: 8, opacity: 0, duration: 0.6, stagger: 0.06 },
        0.2,
      )
      .from(
        "[data-collection-tile]",
        { y: 18, opacity: 0, duration: 0.75, stagger: 0.07 },
        0.3,
      );
  }, root);
  return () => ctx.revert();
}
