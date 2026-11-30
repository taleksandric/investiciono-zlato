import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

/** Native scrolling is the only scene clock. No React state, wheel handlers or timers. */
export function goldHistoryScroll(root: HTMLElement) {
  const scenes = Array.from(
    root.querySelectorAll<HTMLElement>("[data-history-scene]"),
  );
  const macros = Array.from(
    root.querySelectorAll<HTMLElement>("[data-history-macro]"),
  );
  const buttons = Array.from(
    root.querySelectorAll<HTMLButtonElement>("[data-history-target]"),
  );
  const stage = root.querySelector<HTMLElement>("[data-history-stage]")!;
  const sceneGrid = root.querySelector<HTMLElement>("[data-history-scenes]")!;
  const nav = root.querySelector<HTMLElement>("[data-history-nav]")!;
  const navScroll = root.querySelector<HTMLElement>(
    "[data-history-nav-scroll]",
  )!;
  const progress = root.querySelector<HTMLElement>("[data-history-progress]")!;
  const headerHeight = () =>
    Math.ceil(
      document.querySelector("header")?.getBoundingClientRect().height || 110,
    ) + 12;
  const header = document.querySelector("header");
  const syncHeader = () =>
    root.style.setProperty(
      "--history-header",
      `${Math.ceil(header?.getBoundingClientRect().height || 110)}px`,
    );
  const headerObserver = new ResizeObserver(syncHeader);
  if (header) headerObserver.observe(header);
  syncHeader();
  let approaching = false;
  let current = -1;
  let pinned: ScrollTrigger | undefined;
  let reduced = false;
  let desktop = false;
  let cinematic = false;
  const hydrate = (node: Element | undefined) => {
    if (!node) return;
    const nodes = [node, ...node.querySelectorAll("[data-src], [data-srcset]")];
    for (const item of nodes) {
      if (item instanceof HTMLSourceElement && item.dataset.srcset)
        item.srcset = item.dataset.srcset;
      if (
        item instanceof HTMLImageElement &&
        item.dataset.src &&
        !item.getAttribute("src")
      )
        item.src = item.dataset.src;
    }
  };
  const prepare = (index: number) => {
    if (!approaching) return;
    [index - 1, index, index + 1].forEach((i) => {
      hydrate(scenes[i]);
      if (window.matchMedia("(min-width: 1024px)").matches) hydrate(macros[i]);
    });
  };
  const activate = (index: number) => {
    prepare(index);
    if (index === current) return;
    current = index;
    root.dataset.activeHistory = String(index);
    buttons.forEach((button, i) => {
      if (i === index) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    if (cinematic)
      scenes.forEach((scene, i) => {
        scene.inert = i !== index;
        scene.setAttribute("aria-hidden", String(i !== index));
      });
    if (!cinematic) {
      progress.style.transform = `scaleX(${index / (scenes.length - 1)})`;
    }
    if (!desktop) {
      const button = buttons[index];
      navScroll.scrollTo({
        left: Math.max(
          0,
          button.offsetLeft -
            navScroll.clientWidth / 2 +
            button.offsetWidth / 2,
        ),
        behavior: reduced ? "instant" : "smooth",
      });
    }
  };
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          approaching = true;
          if (
            !cinematic ||
            Number((entry.target as HTMLElement).dataset.historyScene) <=
              current + 1
          )
            hydrate(entry.target);
          observer.unobserve(entry.target);
        }
      }),
    { rootMargin: "600px" },
  );
  scenes.forEach((scene) => observer.observe(scene));
  // Macro layers stay deferred until the introduction approaches the viewport.
  const introObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        approaching = true;
        prepare(Math.max(0, current));
        introObserver.disconnect();
      }
    },
    { rootMargin: "500px" },
  );
  introObserver.observe(root);

  const media = gsap.matchMedia();
  media.add(
    {
      wide: "(min-width: 1024px) and (min-height: 720px)",
      all: "all",
      mobile: "(max-width: 1023px) and (min-height: 660px)",
      reduce: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      reduced = !!context.conditions?.reduce;
      desktop = !!context.conditions?.wide && !reduced;
      cinematic = desktop || (!!context.conditions?.mobile && !reduced);
      stage.dataset.mode =
        cinematic && !desktop ? "mobile" : desktop ? "desktop" : "flow";
      const sizeMobile = () => {
        const height = Math.max(
          0,
          window.innerHeight - headerHeight() - nav.offsetHeight - 16,
        );
        stage.style.setProperty("--history-scene-height", `${height}px`);
        const textHeight = Math.max(
          ...scenes.map(
            (scene) =>
              scene
                .querySelector("[data-history-copy]")!
                .getBoundingClientRect().height,
          ),
        );
        stage.style.setProperty(
          "--history-photo-height",
          `${Math.max(160, height - textHeight + 40)}px`,
        );
      };
      if (cinematic && !desktop) sizeMobile();
      current = -1;
      syncHeader();
      const refreshHeader = () => {
        syncHeader();
        if (cinematic && !desktop) sizeMobile();
      };
      ScrollTrigger.addEventListener("refreshInit", refreshHeader);
      if (!reduced) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          })
          .from(root.querySelector("[data-history-heading]"), {
            yPercent: 100,
            opacity: 0,
            duration: 0.9,
            ease: "power2.out",
          })
          .from(
            root.querySelectorAll("[data-history-entrance]"),
            { y: 12, opacity: 0, stagger: 0.07, duration: 0.65 },
            0.1,
          );
      }
      if (cinematic) {
        sceneGrid.classList.add("grid");
        scenes.forEach((scene) => {
          scene.classList.add("col-start-1", "row-start-1");
        });
        nav.classList.remove("sticky");
        gsap.set(scenes.slice(1), { autoAlpha: 0 });
        gsap.set(macros.slice(1), { autoAlpha: 0 });
        const sequence = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: () => `top ${headerHeight()}px`,
            end: () =>
              `+=${Math.round(window.innerHeight * (desktop ? 2.2 : 2.4))}`,
            pin: stage,
            scrub: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) =>
              activate(
                Math.min(
                  scenes.length - 1,
                  Math.floor(self.progress * scenes.length),
                ),
              ),
          },
        });
        pinned = sequence.scrollTrigger;
        sequence.fromTo(
          progress,
          { scaleX: 0 },
          { scaleX: 1, duration: scenes.length },
          0,
        );
        scenes.forEach((scene, i) => {
          const photo = scene.querySelector("[data-history-image]");
          sequence.fromTo(
            photo,
            { scale: 1.025, xPercent: -0.5 },
            { scale: 1, xPercent: 0.5, duration: 1 },
            i,
          );
          if (!i) return;
          const boundary = i - 0.14;
          sequence
            .to(
              [scenes[i - 1], macros[i - 1]],
              { autoAlpha: 0, duration: 0.28 },
              boundary,
            )
            .to([scene, macros[i]], { autoAlpha: 1, duration: 0.28 }, boundary)
            .fromTo(
              scene.querySelector("[data-history-title]"),
              { yPercent: 85 },
              { yPercent: 0, duration: 0.28 },
              boundary,
            )
            .fromTo(
              scene.querySelectorAll(
                "[data-history-date], [data-history-description]",
              ),
              { y: 7, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.24 },
              boundary + 0.04,
            );
        });
        activate(Math.min(4, Math.floor((pinned?.progress || 0) * 5)));
      } else {
        nav.classList.add("sticky");
        let positions: number[] = [];
        const updatePosition = () => {
          const readingLine =
            window.scrollY + headerHeight() + nav.offsetHeight + 60;
          let index = 0;
          positions.forEach((position, i) => {
            if (position <= readingLine) index = i;
          });
          activate(index);
        };
        const measure = () => {
          positions = scenes.map(
            (scene) => window.scrollY + scene.getBoundingClientRect().top,
          );
          updatePosition();
        };
        ScrollTrigger.create({
          trigger: stage,
          start: "top bottom",
          end: "bottom top",
          onUpdate: updatePosition,
          onRefresh: measure,
        });
        measure();
      }
      return () => {
        pinned = undefined;
        delete stage.dataset.mode;
        stage.style.removeProperty("--history-scene-height");
        stage.style.removeProperty("--history-photo-height");
        ScrollTrigger.removeEventListener("refreshInit", refreshHeader);
        sceneGrid.classList.remove("grid");
        scenes.forEach((scene) => {
          scene.classList.remove("col-start-1", "row-start-1");
          scene.inert = false;
          scene.removeAttribute("aria-hidden");
        });
      };
    },
  );
  const navigate = (index: number) => {
    approaching = true;
    prepare(index);
    const y = pinned
      ? pinned.start +
        (pinned.end - pinned.start) * ((index + 0.45) / scenes.length)
      : window.scrollY +
        scenes[index].getBoundingClientRect().top -
        headerHeight() -
        nav.offsetHeight -
        8;
    window.scrollTo({ top: y, behavior: reduced ? "instant" : "smooth" });
  };
  const click = (event: MouseEvent) => {
    const button = (event.target as Element).closest<HTMLButtonElement>(
      "[data-history-target]",
    );
    if (button) navigate(Number(button.dataset.historyTarget));
  };
  const key = (event: KeyboardEvent) => {
    const index = buttons.indexOf(event.target as HTMLButtonElement);
    if (index < 0) return;
    const next =
      event.key === "ArrowRight"
        ? Math.min(4, index + 1)
        : event.key === "ArrowLeft"
          ? Math.max(0, index - 1)
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? 4
              : -1;
    if (next < 0) return;
    event.preventDefault();
    buttons[next].focus({ preventScroll: true });
    navigate(next);
  };
  nav.addEventListener("click", click);
  nav.addEventListener("keydown", key);
  return () => {
    media.revert();
    observer.disconnect();
    headerObserver.disconnect();
    introObserver.disconnect();
    nav.removeEventListener("click", click);
    nav.removeEventListener("keydown", key);
  };
}
