import { gsap } from "gsap";
export function revealProduct(root: HTMLElement) {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const context = gsap.context(() => {
      gsap.from("[data-pdp-gallery]", {
        clipPath: "inset(0 100% 0 0)",
        duration: 0.85,
        ease: "power3.out",
      });
      gsap.from("[data-pdp-heading],[data-pdp-purchase]", {
        opacity: 0,
        y: 10,
        duration: 0.6,
        stagger: 0.08,
        delay: 0.1,
        clearProps: "all",
      });
      gsap.from("[data-pdp-trust]", {
        opacity: 0,
        y: 8,
        duration: 0.5,
        stagger: 0.08,
        delay: 0.35,
        clearProps: "all",
      });
    }, root);
    return () => context.revert();
  });
  return () => media.revert();
}
