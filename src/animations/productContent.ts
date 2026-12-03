import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function revealProductContent(root: HTMLElement) {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const context = gsap.context(() => {
      root
        .querySelectorAll<HTMLElement>("[data-product-reveal]")
        .forEach((el) =>
          gsap.from(el, {
            y: 14,
            opacity: 0,
            duration: 0.65,
            clearProps: "all",
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
          }),
        );
      root
        .querySelectorAll<HTMLElement>("[data-product-mask]")
        .forEach((el) => {
          gsap.from(el, {
            clipPath: "inset(0 12% 0 0)",
            duration: 1,
            ease: "power2.out",
            clearProps: "clipPath",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
          const photo = el.querySelector("[data-product-parallax]");
          if (photo)
            gsap.fromTo(
              photo,
              { yPercent: -2, scale: 1.045, filter: "brightness(.85)" },
              {
                yPercent: 2,
                filter: "brightness(1)",
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              },
            );
        });
    }, root);
    return () => context.revert();
  });
  return () => media.revert();
}
