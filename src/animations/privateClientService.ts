import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function revealPrivateService(root: HTMLElement, reduced: boolean) {
  if (reduced) return () => {};
  const ctx = gsap.context(() => {
    gsap.from("[data-service-heading]", {
      yPercent: 105,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: { trigger: root, start: "top 80%", once: true },
    });
    root
      .querySelectorAll("[data-service-copy], [data-service-benefits]")
      .forEach((part) => {
        gsap.from(
          part.hasAttribute("data-service-benefits") ? part.children : part,
          {
            opacity: 0,
            y: 12,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: { trigger: part, start: "top 92%", once: true },
          },
        );
      });
    gsap.from("[data-service-curtain]", {
      clipPath: "inset(0 0 100% 0)",
      duration: 1.4,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: "[data-service-curtain]",
        start: "top 88%",
        once: true,
      },
    });
    gsap.fromTo(
      "[data-service-photo]",
      { yPercent: -1.5 },
      {
        yPercent: 1.5,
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
