import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function revealNewsletterFooter(root: HTMLElement) {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const ctx = gsap.context(() => {
      const trigger = { trigger: root, start: "top 85%", once: true };
      gsap.from("[data-newsletter-heading]", {
        yPercent: 100,
        opacity: 0,
        duration: 0.85,
        ease: "power2.out",
        scrollTrigger: trigger,
      });
      gsap.from("[data-newsletter-copy]", {
        y: 10,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        scrollTrigger: trigger,
      });
      gsap.from("[data-newsletter-image]", {
        scale: 1.035,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: trigger,
      });
      gsap.from("[data-footer-column]", {
        y: 12,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        scrollTrigger: {
          trigger: "[data-footer-nav]",
          start: "top 90%",
          once: true,
        },
      });
    }, root);
    return () => ctx.revert();
  });
  return () => media.revert();
}
