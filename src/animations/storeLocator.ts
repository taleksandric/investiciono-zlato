import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function revealStoreLocator(root: HTMLElement) {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const context = gsap.context(() => {
      const trigger = { trigger: root, start: "top 85%", once: true };
      gsap.from("[data-locator-heading]", {
        yPercent: 100,
        opacity: 0,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: trigger,
      });
      gsap.from("[data-locator-intro]", {
        y: 8,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        scrollTrigger: trigger,
      });
      gsap.from("[data-locator-map]", {
        clipPath: "inset(0 100% 0 0)",
        duration: 1.05,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: "[data-locator-map]",
          start: "top 88%",
          once: true,
        },
      });
      gsap.from("[data-location-row]", {
        y: 8,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        scrollTrigger: {
          trigger: "[data-location-details]",
          start: "top 90%",
          once: true,
        },
      });
    }, root);
    return () => context.revert();
  });
  return () => media.revert();
}
export function revealLocationDetails(element: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const tween = gsap.fromTo(
    element,
    { opacity: 0.45, y: 6 },
    { opacity: 1, y: 0, duration: 0.35, overwrite: true, ease: "power2.out" },
  );
  return () => {
    tween.kill();
    gsap.set(element, { clearProps: "opacity,transform" });
  };
}
