import { revealScene } from "../../animations/cinematic";
import { useHeroParallax } from "../../hooks/useHeroParallax";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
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
        <source media="(max-width: 1023px)" srcSet={slide.mobileImage} />
        <img
          src={slide.desktopImage}
          alt=""
          width="1920"
          height="1080"
          fetchPriority={slide.id === "gold" ? "high" : "auto"}
          loading="eager"
          className="scene-image absolute inset-0 h-full w-full object-cover object-right"
          style={{
            animationPlayState: paused ? "paused" : "running",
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
          className="absolute inset-0 h-full w-full object-cover object-right"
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
  const mobile = useMediaQuery("(max-width: 1023px)");
  const [manualPause, setManualPause] = useState(false),
    [hover, setHover] = useState(false),
    [focus, setFocus] = useState(false),
    [hidden, setHidden] = useState(document.hidden);
  const sceneElements = useRef<(HTMLElement | null)[]>([]);
  useLayoutEffect(() => {
    const scene = sceneElements.current[index];
    if (scene) return revealScene(scene, reduced);
  }, [index, reduced]);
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
        className="relative h-[900px] overflow-hidden lg:h-[max(780px,91svh)] lg:max-h-[1120px]"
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
            ref={(el) => {
              sceneElements.current[i] = el;
            }}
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
              className={`scene-copy relative z-10 flex h-full flex-col px-6 pt-[156px] lg:justify-center lg:px-12 lg:pb-28 lg:pt-[160px] xl:px-20 ${slide.textPosition === "center" ? "items-center text-center" : ""}`}
            >
              <div
                className={
                  slide.id === "ducats"
                    ? "max-w-[680px] lg:max-w-[900px]"
                    : slide.id === "first"
                      ? "max-w-[680px] lg:max-w-[840px]"
                      : "max-w-[680px]"
                }
                data-active={i === index}
                style={{ transform: "translateY(var(--copy-offset,0px))" }}
              >
                <div className="scene-eyebrow mb-6 flex items-center gap-5 text-[11px] font-medium tracking-[.2em] text-sand lg:mb-8 lg:text-xs">
                  <span className="whitespace-nowrap">{slide.eyebrow}</span>
                </div>
                {(() => {
                  const Heading = i === 0 ? "h1" : "h2";
                  return (
                    <Heading
                      aria-label={slide.heading.join(" ")}
                      className="font-editorial text-[42px] leading-[1] tracking-[-.025em] sm:text-[50px] lg:text-[clamp(58px,5.4vw,94px)]"
                    >
                      {slide.heading
                        .join(" ")
                        .split(" ")
                        .map((line, wordIndex) => (
                          <span
                            key={`${wordIndex}-${line}`}
                            className="-my-[.2em] mr-[.2em] inline-block max-w-full overflow-hidden px-[.06em] pt-[.2em] pb-[.26em] align-bottom"
                          >
                            <span className="headline-ink block">{line}</span>
                          </span>
                        ))}
                    </Heading>
                  );
                })()}
                <p className="scene-description mt-5 max-w-[390px] text-base leading-[1.65] text-ivory/80 lg:mt-7 lg:text-lg">
                  {slide.description}
                </p>
                <div className="scene-actions mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 lg:mt-10">
                  <a
                    href={slide.primaryCta.href}
                    className="group inline-flex min-h-12 items-center gap-7 bg-sand px-6 py-3.5 font-medium text-vault transition-colors hover:bg-ivory lg:px-8 lg:py-4"
                  >
                    {slide.primaryCta.label}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      strokeWidth={1.4}
                    />
                  </a>
                  {slide.secondaryCta && (
                    <a
                      className="border-b border-gold/80 py-1 text-sm text-ivory transition-colors hover:text-sand lg:text-base"
                      href={slide.secondaryCta.href}
                    >
                      {slide.secondaryCta.label}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
        <div
          data-hero-chrome
          className="absolute inset-x-6 bottom-6 z-20 flex items-center justify-between gap-3 lg:inset-x-12 lg:bottom-10 lg:gap-8 xl:inset-x-20"
        >
          <div className="flex min-w-0 items-center gap-3 lg:gap-5">
            <span className="shrink-0 whitespace-nowrap text-lg tabular-nums">
              {String(index + 1).padStart(2, "0")}
              <span className="ml-2 text-xs text-sand/80">
                / {String(slides.length).padStart(2, "0")}
              </span>
            </span>
            <div className="h-[2px] w-5 shrink-0 overflow-hidden bg-ivory/25 sm:w-16 lg:w-28">
              <div
                ref={progress}
                className="h-full origin-left bg-sand transition-transform duration-75 ease-linear motion-reduce:transition-none"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <span className="truncate text-sm text-ivory lg:hidden">
              {slides[index].navigationLabel
                .replace("Investiciono zlato", "Zlato")
                .replace("Investiciono srebro", "Srebro")
                .replace("Prva investicija", "Prvi korak")}
            </span>
          </div>
          <div className="hidden items-center gap-7 lg:flex xl:gap-10">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
                className={`editorial-link min-h-11 text-sm transition-colors ${i === index ? "text-ivory" : "text-sand hover:text-ivory"}`}
              >
                {slide.navigationLabel}
              </button>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-0 lg:gap-2">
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
              onClick={() => {
                if (manualPause) {
                  setManualPause(false);
                  setHover(false);
                  setFocus(false);
                } else setManualPause(true);
              }}
            >
              {manualPause || reduced ? (
                <Play size={14} />
              ) : (
                <Pause size={14} />
              )}
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label="Prethodni slajd"
              onClick={() => go(index - 1)}
            >
              <ArrowLeft size={20} strokeWidth={1.3} />
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label="Sledeći slajd"
              onClick={() => go(index + 1)}
            >
              <ArrowRight size={20} strokeWidth={1.3} />
            </button>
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
