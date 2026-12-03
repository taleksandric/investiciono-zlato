import { gsap } from "gsap";
export function revealPurchase(root: HTMLElement) {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const context = gsap.context(() => {
      gsap.from("[data-purchase-enter]", {
        y: 12,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        clearProps: "all",
      });
      gsap.fromTo(
        "[data-success-stroke]",
        { strokeDasharray: 300, strokeDashoffset: 300 },
        {
          strokeDashoffset: 0,
          duration: 0.9,
          stagger: 0.12,
          clearProps: "all",
        },
      );
    }, root);
    return () => context.revert();
  });
  return () => media.revert();
}

/** Animate only the removed row; return cancellation for route cleanup. */
export function removePurchaseRow(row: HTMLElement, done: () => void) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    done();
    return () => {};
  }
  const animation = gsap.to(row, {
    opacity: 0,
    height: 0,
    minHeight: 0,
    paddingTop: 0,
    paddingBottom: 0,
    marginTop: 0,
    overflow: "hidden",
    duration: 0.22,
    onComplete: done,
  });
  return () => animation.kill();
}
