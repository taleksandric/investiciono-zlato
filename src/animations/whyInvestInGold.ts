import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
/** DOM-only editorial motion; content is visible before initialization. */
export function revealWhyGold(root: HTMLElement, reduced: boolean) {
  if (reduced) return () => {};
  const ctx = gsap.context(() => {
    gsap
      .timeline({
        scrollTrigger: { trigger: root, start: "top 82%", toggleActions: "play none none none" },
        defaults: { ease: "power2.out" },
      })
      .from("[data-why-eyebrow]", { opacity: 0, duration: 0.5 }, 0)
      .from(
        "[data-why-heading]",
        { yPercent: 102, opacity: 0, duration: 1 },
        0.08,
      )
      .from(
        "[data-why-copy]",
        { opacity: 0, y: 10, duration: 0.8, stagger: 0.12 },
        0.3,
      );
    const photograph = root.querySelector<HTMLElement>("[data-why-curtain]");
    if (photograph)
      gsap.from(photograph, {
        clipPath: "inset(0 0 100% 0)",
        duration: 1.4,
        ease: "power2.inOut",
        scrollTrigger: { trigger: photograph, start: "top 88%", toggleActions: "play none none none" },
      });
    gsap.fromTo(
      "[data-why-photo]",
      { yPercent: -2 },
      {
        yPercent: 2,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      },
    );
  }, root);
  return () => ctx.revert();
}
