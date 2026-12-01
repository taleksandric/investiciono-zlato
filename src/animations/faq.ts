import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function revealFaq(root: HTMLElement) {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const ctx = gsap.context(() => {
      const scrollTrigger = { trigger: root, start: "top 85%", once: true };
      gsap.from("[data-faq-heading]", {
        yPercent: 100,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger,
      });
      gsap.from("[data-faq-intro]", {
        y: 8,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        scrollTrigger,
      });
      gsap.from("[data-faq-row]", {
        y: 6,
        opacity: 0,
        duration: 0.45,
        stagger: 0.055,
        scrollTrigger,
      });
    }, root);
    return () => ctx.revert();
  });
  return () => media.revert();
}
