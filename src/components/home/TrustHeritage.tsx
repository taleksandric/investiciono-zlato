import { useEffect, useRef, useState } from "react";
import { heritage } from "../../data/heritage";
import { useMediaQuery } from "../../hooks/useMediaQuery";

export function TrustHeritage() {
  const root = useRef<HTMLElement>(null),
    stage = useRef<HTMLDivElement>(null),
    progress = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false),
    [failed, setFailed] = useState(false);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  useEffect(() => {
    setReady(false);
    setFailed(false);
    let disposed = false,
      frame = 0,
      visible = false,
      scene:
        | Awaited<
            ReturnType<
              typeof import("../../animations/heritage/scene").createHeritageScene
            >
          >
        | undefined;
    let loading = false;
    const update = () => {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      frame = requestAnimationFrame(() => {
        const box = root.current!.getBoundingClientRect();
        const p = reduced
          ? 0
          : Math.max(
              0,
              Math.min(1, -box.top / Math.max(1, box.height - innerHeight)),
            );
        scene?.render(p);
        if (progress.current) progress.current.style.transform = `scaleX(${p})`;
      });
    };
    const observer = new IntersectionObserver(
      async ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !loading) {
          loading = true;
          try {
            const { createHeritageScene } =
              await import("../../animations/heritage/scene");
            if (disposed) return;
            scene = await createHeritageScene(stage.current!);
            if (disposed) {
              scene.dispose();
              return;
            }
            setReady(true);
            update();
          } catch {
            if (!disposed) setFailed(true);
          }
        }
        if (visible) update();
      },
      { rootMargin: "150px" },
    );
    observer.observe(root.current!);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("visibilitychange", update);
      scene?.dispose();
    };
  }, [reduced]);
  return (
    <section
      ref={root}
      aria-labelledby="heritage-title"
      className={`relative bg-vault text-ivory ${reduced ? "" : "min-h-[180svh] lg:min-h-[220svh]"}`}
    >
      <div className="sticky top-[108px] isolate flex min-h-[calc(100svh-108px)] flex-col justify-center overflow-hidden px-6 py-6 md:px-12 lg:px-20 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_40%,#5d422632,transparent_60%)]"
        />
        <div className="relative mx-auto grid w-full max-w-[1720px] items-center gap-x-16 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="mb-5 text-xs tracking-[.24em] text-sand">
              {heritage.eyebrow}
            </p>
            <h2
              id="heritage-title"
              className="font-editorial text-[38px] leading-[1.02] tracking-[-.025em] md:text-6xl xl:text-[76px]"
            >
              {heritage.heading[0]}{" "}
              <em className="font-normal text-sand">{heritage.heading[1]}</em>
            </h2>
            <p className="mt-4 max-w-md text-sm lg:text-base leading-relaxed text-ivory/65">
              {heritage.description}
            </p>
            <a
              href={heritage.href}
              className="mt-4 inline-flex min-h-11 items-center border-b border-gold pb-1 text-sm text-ivory"
            >
              Upoznajte C. Hafner
            </a>
            <div className="mt-10 hidden gap-6 border-t border-sand/20 pt-6 lg:grid lg:grid-cols-3">
              {heritage.details.map((d) => (
                <div key={d.title}>
                  <h3 className="mb-3 font-editorial text-2xl text-sand">
                    {d.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ivory/60">
                    {d.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <figure className="relative min-w-0">
            <div
              ref={stage}
              className="relative h-[32svh] min-h-[220px] w-full lg:h-[60svh] lg:min-h-[440px] lg:max-h-[680px]"
              role="img"
              aria-label="Trodimenzionalna urednička interpretacija C. Hafner poluge. Skrol okreće isti model oko vertikalne ose."
            >
              {!ready && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <img
                    src="/images/products/gold-100g.png"
                    alt="Originalni kataloški prikaz C. Hafner poluge od 100 grama"
                    className="h-48 w-auto rounded-sm"
                    loading="lazy"
                  />
                  <span className="text-xs text-sand">
                    {failed
                      ? "Originalni kataloški prikaz"
                      : "Priprema 3D prikaza…"}
                  </span>
                </div>
              )}
            </div>
            <figcaption className="mx-auto max-w-md text-center">
              <p className="text-xs tracking-[.18em] text-sand">
                {heritage.product}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-ivory/45">
                3D urednička interpretacija · oznake prema katalogu.
                <br />
                Proizvod se isporučuje u originalnom zaštitnom pakovanju.
              </p>
            </figcaption>
          </figure>
        </div>
        {!reduced && (
          <div className="relative mx-auto mt-6 flex w-full max-w-[1720px] items-center gap-5 text-xs text-sand/70">
            <span>Skrolujte da istražite detalje</span>
            <span className="h-px max-w-40 flex-1 overflow-hidden bg-sand/20">
              <span
                ref={progress}
                className="block h-full origin-left scale-x-0 bg-gold"
              />
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
