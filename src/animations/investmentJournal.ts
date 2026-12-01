import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function revealJournal(root: HTMLElement) {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const context = gsap.context(() => {
      gsap.from("[data-journal-heading]", {
        yPercent: 100,
        opacity: 0,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: { trigger: root, start: "top 85%", once: true },
      });
      gsap.from("[data-journal-intro]", {
        opacity: 0,
        y: 10,
        stagger: 0.1,
        duration: 0.7,
        scrollTrigger: { trigger: root, start: "top 82%", once: true },
      });
      gsap.from("[data-journal-curtain]", {
        clipPath: "inset(0 0 100% 0)",
        duration: 1.1,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: "[data-journal-feature]",
          start: "top 85%",
          once: true,
        },
      });
      gsap.from("[data-journal-feature-copy]", {
        opacity: 0,
        y: 12,
        duration: 0.8,
        scrollTrigger: {
          trigger: "[data-journal-feature]",
          start: "top 80%",
          once: true,
        },
      });
      root.querySelectorAll("[data-journal-secondary]").forEach((card, i) =>
        gsap.from(card, {
          opacity: 0,
          y: 14,
          duration: 0.8,
          delay: i * 0.1,
          scrollTrigger: { trigger: card, start: "top 92%", once: true },
        }),
      );
    }, root);
    return () => context.revert();
  });
  return () => media.revert();
}
