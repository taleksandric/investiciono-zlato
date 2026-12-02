import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function revealCategory(root: HTMLElement) {
  const m = gsap.matchMedia();
  m.add("(prefers-reduced-motion: no-preference)", () => {
    const ctx = gsap.context(() => {
      const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });
      entrance
        .from(
          "[data-category-curtain]",
          { clipPath: "inset(0 0 0 100%)", duration: 0.85 },
          0,
        )
        .from("[data-category-photo]", { scale: 1.035, duration: 1 }, 0)
        .from(
          "[data-category-breadcrumb]",
          { opacity: 0, y: 5, duration: 0.45 },
          0.05,
        )
        .from(
          "[data-category-eyebrow]",
          { opacity: 0, y: 6, duration: 0.5 },
          0.1,
        )
        .from("[data-category-title]", { yPercent: 110, duration: 0.75 }, 0.12)
        .from("[data-category-copy]", { opacity: 0, y: 8, duration: 0.6 }, 0.22)
        .from(
          "[data-weight]",
          { opacity: 0, y: 10, duration: 0.5, stagger: 0.065 },
          0.25,
        )
        .from(
          "[data-category-trust]",
          { opacity: 0, y: 6, duration: 0.5, stagger: 0.07 },
          0.4,
        );
      gsap.to("[data-category-photo]", {
        y: 14,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-category-hero]",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      root
        .querySelectorAll("[data-category-guide]")
        .forEach((banner) =>
          gsap.from(banner, {
            opacity: 0,
            y: 12,
            duration: 0.6,
            scrollTrigger: { trigger: banner, start: "top 94%", once: true },
          }),
        );
    }, root);
    return () => ctx.revert();
  });
  return () => m.revert();
}
const snapshots = new WeakMap<HTMLElement, Map<string, HTMLElement>>();
export function arrangeProducts(
  root: HTMLElement,
  previous: Map<string, DOMRect>,
) {
  root.querySelectorAll("[data-exit-copy]").forEach((el) => {
    gsap.killTweensOf(el);
    el.remove();
  });
  const elements = [...root.querySelectorAll<HTMLElement>("[data-product-id]")];
  gsap.killTweensOf(elements);
  gsap.set(elements, { clearProps: "transform,opacity" });
  const next = new Map(
    elements.map((el) => {
      const r = el.getBoundingClientRect();
      return [
        el.dataset.productId!,
        new DOMRect(
          r.left + window.scrollX,
          r.top + window.scrollY,
          r.width,
          r.height,
        ),
      ];
    }),
  );
  const old = snapshots.get(root);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) {
    const base = root.getBoundingClientRect();
    old?.forEach((node, id) => {
      const r = previous.get(id);
      if (
        next.has(id) ||
        !r ||
        r.bottom < scrollY ||
        r.top > scrollY + innerHeight
      )
        return;
      const ghost = node.cloneNode(true) as HTMLElement;
      ghost.removeAttribute("data-product-id");
      ghost.dataset.exitCopy = "true";
      ghost.inert = true;
      ghost.setAttribute("aria-hidden", "true");
      ghost.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
      Object.assign(ghost.style, {
        position: "absolute",
        opacity: "1",
        transform: "none",
        pointerEvents: "none",
        left: `${r.left - base.left - scrollX}px`,
        top: `${r.top - base.top - scrollY}px`,
        width: `${r.width}px`,
        height: `${r.height}px`,
        zIndex: "1",
      });
      root.append(ghost);
      gsap.to(ghost, {
        opacity: 0,
        duration: 0.18,
        onComplete: () => ghost.remove(),
      });
    });
    elements.forEach((el, i) => {
      const before = previous.get(el.dataset.productId!),
        after = next.get(el.dataset.productId!)!;
      if (after.top > scrollY + innerHeight + 200) return;
      gsap.fromTo(
        el,
        {
          x: before ? before.left - after.left : 0,
          y: before ? before.top - after.top : 8,
          opacity: before ? 1 : 0,
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.24,
          delay: previous.size ? 0 : Math.min(i * 0.035, 0.14),
          clearProps: "transform,opacity",
        },
      );
    });
  }
  snapshots.set(
    root,
    new Map(
      elements.map((el) => [
        el.dataset.productId!,
        el.cloneNode(true) as HTMLElement,
      ]),
    ),
  );
  return next;
}
export function stopProductMotion(root: HTMLElement) {
  gsap.killTweensOf(
    root.querySelectorAll("[data-product-id],[data-exit-copy]"),
  );
  root.querySelectorAll("[data-exit-copy]").forEach((el) => el.remove());
  snapshots.delete(root);
}
