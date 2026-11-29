import { demoMarketSnapshot } from "../../data/market";
import { useHeroParallax } from "../../hooks/useHeroParallax";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import type { HeroSlide } from "../../data/slides";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import {
  advanceClock,
  wrapIndex,
  swipeDirection,
} from "../../utils/slider.mjs";
import { HeroTrustBar } from "./HeroTrustBar";
function SlideMedia({
  slide,
  active,
  paused,
  mobile,
  reduced,
}: {
  slide: HeroSlide;
  active: boolean;
  paused: boolean;
  mobile: boolean;
  reduced: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const source = mobile ? slide.mobileVideo : slide.desktopVideo;
  useEffect(() => {
    if (!video.current) return;
    if (paused || !active || reduced) video.current.pause();
    else void video.current.play().catch(() => {});
  }, [active, paused, reduced, source]);
  return (
    <>
      <picture>
        <source media="(max-width: 767px)" srcSet={slide.mobileImage} />
        <img
          src={slide.desktopImage}
          alt=""
          width="1920"
          height="1080"
          fetchPriority={slide.id === "gold" ? "high" : "auto"}
          loading="eager"
          className="scene-image absolute inset-x-0 bottom-0 h-[calc(100%-11rem)] w-full object-cover md:inset-0 md:h-full"
          style={{
            animationPlayState: paused ? "paused" : "running",
            maskImage: mobile
              ? "linear-gradient(to bottom,transparent,#000 22%)"
              : undefined,
          }}
        />
      </picture>
      {active && source && !reduced && (
        <video
          ref={video}
          key={source}
          src={source}
          poster={
            mobile
              ? (slide.mobileVideoPoster ?? slide.mobileImage)
              : slide.videoPoster
          }
          muted
          playsInline
          loop
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </>
  );
}
export function CinematicHeroSlider({
  slides,
  obstructed = false,
}: {
  slides: HeroSlide[];
  obstructed?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [visited, setVisited] = useState(() => new Set([0]));
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const parallax = useHeroParallax(reduced);
  const mobile = useMediaQuery("(max-width: 767px)");
  const [manualPause, setManualPause] = useState(false),
    [hover, setHover] = useState(false),
    [focus, setFocus] = useState(false),
    [hidden, setHidden] = useState(document.hidden);
  const elapsed = useRef(0),
    progress = useRef<HTMLDivElement>(null),
    touch = useRef({ x: 0, y: 0 });
  const paused =
    manualPause || hover || focus || hidden || reduced || obstructed;
  const go = (next: number, manual = true) => {
    const n = wrapIndex(next, slides.length);
    elapsed.current = 0;
    if (progress.current) progress.current.style.transform = "scaleX(0)";
    setVisited((v) => new Set([...v, n]));
    setIndex(n);
    if (manual) setManualPause(true);
  };
  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);
  useEffect(() => {
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const tick = advanceClock(
        elapsed.current,
        now - last,
        slides[index].autoplayDuration,
        paused,
      );
      last = now;
      elapsed.current = tick.elapsed;
      if (progress.current)
        progress.current.style.transform = `scaleX(${tick.progress})`;
      if (tick.complete && !paused) go(index + 1, false);
    }, 50);
    return () => clearInterval(timer);
  }, [index, paused, slides]);
  return (
    <section
      ref={parallax}
      aria-label="Kolekcije plemenitih metala"
      aria-roledescription="karusel"
      className="relative isolate bg-vault text-ivory"
      onKeyDown={(e) => {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(index + 1);
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(index - 1);
        }
      }}
    >
      <div
        className="relative h-[790px] min-h-[740px] overflow-hidden md:h-[max(720px,88svh)] md:max-h-[1120px]"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocusCapture={() => setFocus(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false);
        }}
        onTouchStart={(e) => {
          touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          setManualPause(true);
        }}
        onTouchEnd={(e) => {
          const dir = swipeDirection(touch.current, {
            x: e.changedTouches[0].clientX,
            y: e.changedTouches[0].clientY,
          });
          if (dir) go(index + dir);
        }}
      >
        {slides.map((slide, i) => (
          <article
            key={slide.id}
            aria-label={`${i + 1} od ${slides.length}: ${slide.navigationLabel}`}
            aria-roledescription="slajd"
            aria-hidden={i !== index}
            inert={i !== index}
            className={`absolute inset-0 transition-opacity duration-[1200ms] motion-reduce:transition-none ${i === index ? "z-10 opacity-100" : "z-0 opacity-0"}`}
          >
            {visited.has(i) && (
              <div
                className="absolute inset-0"
                style={{ transform: "translateY(var(--hero-offset,0px))" }}
              >
                <SlideMedia
                  slide={slide}
                  active={i === index}
                  paused={paused}
                  mobile={mobile}
                  reduced={reduced}
                />
              </div>
            )}
            <div
              className="absolute inset-0"
              style={{
                background: mobile
                  ? slide.overlay.mobile
                  : slide.overlay.desktop,
              }}
            />
            <div
              className={`relative z-10 flex h-full flex-col px-6 pt-32 md:justify-center md:px-12 md:pb-28 md:pt-32 xl:px-20 ${slide.textPosition === "center" ? "items-center text-center" : ""}`}
            >
              <div className="max-w-[760px]" data-active={i === index}>
                <div className="reveal mb-5 flex items-center gap-5 text-[11px] font-medium tracking-[.23em] text-sand md:mb-7 md:text-[13px]">
                  <span className="whitespace-nowrap">{slide.eyebrow}</span>
                  <span className="hidden h-px w-12 bg-gold sm:block" />
                </div>
                {i === 0 ? (
                  <h1 className="font-editorial text-[48px] leading-[.97] tracking-[-.035em] md:text-[clamp(64px,6.4vw,112px)]">
                    {slide.heading.map((line, n) => (
                      <span
                        key={line}
                        className="reveal block"
                        style={{ "--delay": `${n * 100}ms` } as CSSProperties}
                      >
                        {line}
                      </span>
                    ))}
                  </h1>
                ) : (
                  <h2 className="font-editorial text-[44px] leading-[1.02] tracking-[-.035em] md:text-[clamp(60px,5.6vw,98px)]">
                    {slide.heading.map((line, n) => (
                      <span
                        key={line}
                        className="reveal block"
                        style={{ "--delay": `${n * 100}ms` } as CSSProperties}
                      >
                        {line}
                      </span>
                    ))}
                  </h2>
                )}
                <p
                  className="reveal mt-5 max-w-[440px] text-base leading-relaxed text-ivory/80 md:mt-7 md:text-lg"
                  style={{ "--delay": "150ms" } as CSSProperties}
                >
                  {slide.description}
                </p>
                <div
                  className="reveal mt-6 flex flex-wrap items-center gap-x-7 gap-y-4 md:mt-9"
                  style={{ "--delay": "220ms" } as CSSProperties}
                >
                  <a
                    href={slide.primaryCta.href}
                    className="group inline-flex min-h-12 items-center gap-7 bg-sand px-6 py-3.5 font-medium text-vault transition-colors hover:bg-ivory md:px-8 md:py-4"
                  >
                    {slide.primaryCta.label}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      strokeWidth={1.4}
                    />
                  </a>
                  {slide.secondaryCta && (
                    <a
                      className="border-b border-gold/80 py-1 text-sm text-ivory transition-colors hover:text-sand md:text-base"
                      href={slide.secondaryCta.href}
                    >
                      {slide.secondaryCta.label}
                    </a>
                  )}
                </div>
                {i === 0 && (
                  <p className="mt-5 hidden text-xs text-sand/75 md:block">
                    Demo podaci · ažurirano pre{" "}
                    {Math.max(
                      0,
                      Math.floor(
                        (Date.now() -
                          Date.parse(demoMarketSnapshot.updatedAt)) /
                          60000,
                      ),
                    )}{" "}
                    min
                  </p>
                )}
              </div>
            </div>
          </article>
        ))}
        <div className="absolute inset-x-6 bottom-7 z-20 md:inset-x-12 md:bottom-9 xl:inset-x-20">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="text-xl tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="h-px w-10 bg-sand/40" />
              <span className="text-sm text-sand/80">
                {String(slides.length).padStart(2, "0")}
              </span>
              <span className="ml-3 hidden text-sm text-sand sm:inline">
                {slides[index].navigationLabel}
              </span>
            </div>
            <div className="flex items-center gap-1 bg-vault/60 px-1">
              <button
                type="button"
                className="icon-button"
                aria-label={
                  manualPause
                    ? "Pokreni automatsku smenu"
                    : "Pauziraj automatsku smenu"
                }
                aria-pressed={manualPause}
                disabled={reduced}
                title={
                  reduced
                    ? "Animacija isključena prema sistemskom podešavanju"
                    : undefined
                }
                onClick={() => setManualPause((v) => !v)}
              >
                {manualPause || reduced ? (
                  <Play size={16} />
                ) : (
                  <Pause size={16} />
                )}
              </button>
              <span className="mx-2 h-4 w-px bg-sand/30" />
              <button
                type="button"
                className="icon-button"
                aria-label="Prethodni slajd"
                onClick={() => go(index - 1)}
              >
                <ArrowLeft size={21} strokeWidth={1.3} />
              </button>
              <button
                type="button"
                className="icon-button"
                aria-label="Sledeći slajd"
                onClick={() => go(index + 1)}
              >
                <ArrowRight size={21} strokeWidth={1.3} />
              </button>
            </div>
          </div>
          <div className="h-px overflow-hidden bg-sand/25">
            <div
              ref={progress}
              className="h-full origin-left bg-sand"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <div className="mt-5 hidden grid-cols-4 gap-8 md:grid">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
                className={`min-h-7 text-left text-sm transition-colors hover:text-ivory ${i === index ? "text-ivory" : "text-sand/60"}`}
              >
                {slide.navigationLabel}
              </button>
            ))}
          </div>
        </div>
      </div>
      <HeroTrustBar />
      <p
        className="sr-only"
        aria-live={paused ? "polite" : "off"}
        aria-atomic="true"
      >
        {slides[index].navigationLabel}, slajd {index + 1} od {slides.length}
      </p>
    </section>
  );
}
