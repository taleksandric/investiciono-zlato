import { useEffect, useRef, useState } from "react";
import { MapPin, Plus, Minus, LocateFixed, RotateCcw } from "lucide-react";
import type { StoreLocation } from "../../data/storeLocations";
import type { LocationMapController, MapState } from "../../utils/locationMap";
export function LocationMap({
  selected,
  onSelect,
}: {
  selected: StoreLocation;
  onSelect: (id: string) => void;
}) {
  const root = useRef<HTMLDivElement>(null),
    canvas = useRef<HTMLDivElement>(null),
    controller = useRef<LocationMapController | null>(null);
  const latest = useRef(selected),
    callback = useRef(onSelect);
  const [state, setState] = useState<MapState>("loading");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    callback.current = onSelect;
  }, [onSelect]);
  useEffect(() => {
    latest.current = selected;
    controller.current?.select(selected);
  }, [selected]);
  useEffect(() => {
    let disposed = false;
    let started = false;
    const load = () => {
      if (started) return;
      started = true;
      setState("loading");
      import("../../utils/locationMap")
        .then(({ createLocationMap }) => {
          if (disposed || !canvas.current) return;
          try {
            controller.current = createLocationMap(
              canvas.current,
              latest.current,
              (id) => callback.current(id),
              (s) => {
                if (!disposed) setState(s);
              },
            );
          } catch {
            setState("error");
          }
        })
        .catch(() => {
          if (!disposed) setState("error");
        });
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          load();
        }
      },
      { rootMargin: "400px" },
    );
    if (root.current) observer.observe(root.current);
    return () => {
      disposed = true;
      observer.disconnect();
      controller.current?.destroy();
      controller.current = null;
    };
  }, [attempt]);
  const controls = [
    {
      label: "Uvećajte mapu",
      icon: Plus,
      action: () => controller.current?.zoom(1),
    },
    {
      label: "Umanjite mapu",
      icon: Minus,
      action: () => controller.current?.zoom(-1),
    },
    {
      label: "Vratite mapu na izabranu poslovnicu",
      icon: LocateFixed,
      action: () => controller.current?.recenter(),
    },
  ];
  return (
    <div
      ref={root}
      data-locator-map
      className="relative isolate h-[330px] overflow-hidden bg-[#E8DFD0] sm:h-[400px] lg:h-[650px]"
      role="region"
      aria-label={`Mapa poslovnice — ${selected.city}`}
    >
      <div
        ref={canvas}
        className="absolute inset-0"
        style={{ position: "absolute", width: "100%", height: "100%" }}
      />
      {state === "loading" && (
        <div
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#E8DFD0] text-espresso/65"
          role="status"
        >
          <MapPin size={24} className="mr-3" aria-hidden="true" />
          Učitavanje mape…
        </div>
      )}
      {state === "error" && (
        <div
          className="absolute inset-x-4 top-4 z-20 border border-sand bg-porcelain/95 p-5 text-espresso"
          role="status"
        >
          <p className="text-base">Mapa trenutno nije dostupna.</p>
          <p className="mt-1 text-sm text-espresso/70">
            Adresa, kontakt i uputstva za dolazak ostaju dostupni.
          </p>
          <button
            type="button"
            onClick={() => setAttempt((v) => v + 1)}
            className="mt-2 inline-flex min-h-11 items-center gap-2 underline underline-offset-4"
          >
            <RotateCcw size={18} aria-hidden="true" />
            Pokušajte ponovo
          </button>
        </div>
      )}
      <div className="absolute right-4 top-4 z-10 flex flex-col gap-2">
        {controls.map(({ label, icon: Icon, action }) => (
          <button
            type="button"
            key={label}
            aria-label={label}
            title={label}
            disabled={state !== "ready"}
            onClick={action}
            className="flex h-12 w-12 items-center justify-center border border-sand/60 bg-porcelain text-espresso transition-colors hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso disabled:opacity-40"
          >
            <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
          </button>
        ))}
      </div>
      {state === "ready" && (
        <div className="pointer-events-none absolute bottom-10 left-4 z-10 hidden max-w-[250px] items-center gap-4 bg-espresso/95 px-4 py-3 text-ivory sm:flex">
          <img
            src="/images/logo-original.png"
            alt="Zlatni Standard"
            width="110"
            height="46"
            className="h-auto w-[90px]"
          />
          <span className="border-l border-sand/35 pl-4 font-editorial text-xl">
            {selected.city}
          </span>
        </div>
      )}
    </div>
  );
}
