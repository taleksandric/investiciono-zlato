import { useEffect, useRef, useState } from "react";
export type ContentAnchor = { id: string; label: string };
export function ProductContentNavigation({
  items,
}: {
  items: ContentAnchor[];
}) {
  const [active, setActive] = useState(items[0]?.id);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      const threshold =
        (parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--header-height",
          ),
        ) || 126) + 88;
      let current = items[0]?.id;
      for (const item of items)
        if (
          (document.getElementById(item.id)?.getBoundingClientRect().top ??
            Infinity) <= threshold
        )
          current = item.id;
      setActive(current);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);
  useEffect(() => {
    const link = nav.current?.querySelector<HTMLAnchorElement>(
      `a[href="#${active}"]`,
    );
    if (link && nav.current)
      nav.current.scrollTo({
        left:
          link.offsetLeft - nav.current.clientWidth / 2 + link.offsetWidth / 2,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
  }, [active]);
  return (
    <div className="sticky top-[var(--header-height,126px)] z-10 border-y border-sand/45 bg-porcelain">
      <nav
        ref={nav}
        aria-label="Sadržaj proizvoda"
        className="relative mx-auto flex h-14 max-w-[1800px] gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-5 text-base max-md:[mask-image:linear-gradient(to_right,#000_82%,transparent)] md:justify-center md:gap-10 md:px-10"
      >
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={active === item.id ? "location" : undefined}
            onClick={(e) => {
              const target = document.getElementById(item.id);
              if (target) {
                e.preventDefault();
                history.replaceState(null, "", `#${item.id}`);
                target.scrollIntoView({
                  behavior: matchMedia("(prefers-reduced-motion: reduce)")
                    .matches
                    ? "auto"
                    : "smooth",
                  block: "start",
                });
              }
            }}
            className={`relative flex shrink-0 items-center border-b-2 transition-colors motion-reduce:transition-none ${active === item.id ? "border-gold text-espresso" : "border-transparent text-espresso/60 hover:text-espresso"}`}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
