import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check, ArrowUpRight } from "lucide-react";
import { manufacturers } from "../../data/manufacturers";
import type { Product } from "../../data/products";
import {
  browseProducts,
  activeCount,
  emptyBrowse,
  type BrowseState,
} from "../../utils/categoryBrowsing";
export type FilterProps = {
  products: Product[];
  state: BrowseState;
  update: (patch: Partial<BrowseState>, reset?: boolean) => void;
};
export const filterGroups = [
  ["brand", "Proizvođač"],
  ["weight", "Gramaža"],
  ["price", "Cena"],
  ["availability", "Dostupnost"],
] as const;
export function FilterFields({
  group,
  products,
  state,
  update,
}: { group: (typeof filterGroups)[number][0] } & FilterProps) {
  if (group === "price")
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {(["min", "max"] as const).map((k) => (
            <label key={k} className="text-sm">
              {k === "min" ? "Od" : "Do"} (RSD)
              <input
                type="number"
                min="0"
                value={state[k]}
                onChange={(e) => update({ [k]: e.target.value })}
                className="mt-2 h-12 w-full border border-sand/50 bg-[#F8F3ED] px-3 focus:border-gold focus:outline-gold"
              />
            </label>
          ))}
        </div>
        <label className="block text-sm">
          Maksimalna cena
          <input
            aria-label="Maksimalna cena klizač"
            type="range"
            min="0"
            max={Math.ceil(Math.max(...products.map((p) => p.price)))}
            value={
              state.max || Math.ceil(Math.max(...products.map((p) => p.price)))
            }
            onChange={(e) => update({ max: e.target.value })}
            className="mt-3 w-full accent-[#AD8A4D]"
          />
        </label>
        {state.min !== "" &&
          state.max !== "" &&
          Number(state.min) > Number(state.max) && (
            <p className="text-sm">Minimalna cena je veća od maksimalne.</p>
          )}
      </div>
    );
  const options =
    group === "brand"
      ? ([
          ...new Set(products.map((p) => p.manufacturer).filter(Boolean)),
        ] as string[])
      : group === "weight"
        ? [
            ...new Set(
              products.map((p) => p.grams).filter((n) => n !== undefined),
            ),
          ]
            .sort((a, b) => a! - b!)
            .map(String)
        : ["available", "inquiry"];
  return (
    <div
      className={group === "weight" ? "grid grid-cols-3 gap-2" : "space-y-2"}
    >
      {options.map((value) => {
        const manufacturer =
          group === "brand"
            ? manufacturers.find((m) => m.name === value)
            : undefined;
        const count = browseProducts(products, {
          ...state,
          [group]: [value],
        }).length;
        const selected = state[group].includes(value);
        const title =
          group === "weight"
            ? value.replace(".", ",") + " g"
            : group === "availability"
              ? value === "available"
                ? "Lager opcija"
                : "Na upit / avansno"
              : value;
        return (
          <div
            key={value}
            className={`flex items-center border transition-colors motion-reduce:transition-none ${selected ? "border-gold bg-[#EEE5D7]" : "border-transparent bg-[#F8F3ED] hover:border-sand/70"}`}
          >
            <label
              className={`relative flex min-w-0 flex-1 cursor-pointer items-center ${group === "weight" ? "min-h-16 flex-wrap justify-center gap-x-2 px-2 py-3" : "min-h-16 gap-3 px-3 py-2"}`}
            >
              <input
                type="checkbox"
                aria-label={`${title} (${count})`}
                checked={selected}
                onChange={() =>
                  update({
                    [group]: selected
                      ? state[group].filter((x) => x !== value)
                      : [...state[group], value],
                  })
                }
                className="peer sr-only"
              />
              <span className="pointer-events-none absolute inset-0 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold" />
              {group !== "weight" && (
                <span
                  aria-hidden="true"
                  className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center border ${selected ? "border-espresso bg-espresso text-ivory" : "border-espresso/35"}`}
                >
                  {selected && <Check size={13} strokeWidth={2} />}
                </span>
              )}
              {manufacturer ? (
                <span className="flex min-w-0 flex-1 flex-col items-start gap-1">
                  <img
                    src={manufacturer.logo}
                    alt=""
                    width="140"
                    height="40"
                    className={
                      manufacturer.id === "argor_heraeus"
                        ? "h-10 w-[82px] object-contain"
                        : "h-8 w-[128px] object-contain"
                    }
                  />
                  <span className="text-sm leading-snug">{title}</span>
                </span>
              ) : (
                <span
                  className={
                    group === "weight" ? "text-base" : "flex-1 text-base"
                  }
                >
                  {title}
                </span>
              )}
              <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-espresso/5 px-1 text-xs tabular-nums text-espresso/60">
                {count}
              </span>
              {group === "weight" && selected && (
                <Check aria-hidden="true" size={14} className="text-gold" />
              )}
            </label>
            {manufacturer && (
              <a
                href={manufacturer.href}
                aria-label={`Kolekcija ${value}`}
                title={`Kolekcija ${value}`}
                className="flex min-h-11 w-11 shrink-0 items-center justify-center text-espresso/55 hover:text-espresso"
              >
                <ArrowUpRight size={18} />
              </a>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function FilterDropdown({
  group,
  label,
  ...props
}: { group: (typeof filterGroups)[number][0]; label: string } & FilterProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const selectedCount =
    group === "price"
      ? Number(props.state.min !== "") + Number(props.state.max !== "")
      : props.state[group].length;
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <div
      ref={root}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`flex min-h-12 items-center gap-2 border-b-2 px-3 text-[15px] transition-colors motion-reduce:transition-none ${open || selectedCount ? "border-gold bg-sand/15 text-espresso" : "border-transparent hover:bg-sand/15"}`}
      >
        {label}
        {selectedCount > 0 && (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-espresso px-1 text-[11px] text-ivory">
            {selectedCount}
          </span>
        )}
        <ChevronDown
          size={16}
          className={`transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-20 mt-3 max-h-[70vh] w-[340px] overflow-y-auto border border-sand/40 bg-porcelain p-5 shadow-[0_16px_40px_-16px_rgba(53,42,35,0.3)]">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="font-editorial text-2xl">{label}</p>
            {selectedCount > 0 && (
              <button
                onClick={() =>
                  props.update(
                    group === "price" ? { min: "", max: "" } : { [group]: [] },
                  )
                }
                className="min-h-11 text-xs text-espresso/65 underline underline-offset-4"
              >
                Poništi
              </button>
            )}
          </div>
          <FilterFields group={group} {...props} />
        </div>
      )}
    </div>
  );
}
export function CategoryFilterDrawer(
  props: FilterProps & { close: () => void },
) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <p className="mb-3 text-sm text-espresso/65">
        Aktivni filteri: {activeCount(props.state)}
      </p>
      <div className="min-h-0 flex-1 overflow-auto pr-2 [scrollbar-width:thin] [scrollbar-color:#C9B69A_transparent] max-sm:-mx-4 max-sm:space-y-3 max-sm:px-4 max-sm:pb-3 max-sm:pr-4">
        {filterGroups.map(([group, label]) => (
          <details
            key={group}
            open
            className="group/filter border-t border-sand/40 py-4 max-sm:border max-sm:border-sand/40 max-sm:bg-porcelain max-sm:px-4 max-sm:py-1"
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-editorial text-[26px] max-sm:min-h-12 max-sm:font-sans max-sm:text-base max-sm:font-medium [&::-webkit-details-marker]:hidden">
              {label}
              <ChevronDown
                aria-hidden="true"
                size={18}
                className="text-gold transition-transform group-open/filter:rotate-180 motion-reduce:transition-none"
              />
            </summary>
            <div className="pb-1 pt-2 max-sm:pb-4 max-sm:pt-1">
              <FilterFields group={group} {...props} />
            </div>
          </details>
        ))}
      </div>
      <div className="sticky bottom-0 space-y-2 border-t border-gold/25 bg-porcelain py-4 pb-[max(1rem,env(safe-area-inset-bottom))] max-sm:-mx-4 max-sm:space-y-1 max-sm:px-4 max-sm:pb-[max(0.75rem,env(safe-area-inset-bottom))] max-sm:pt-3">
        <button
          onClick={props.close}
          className="min-h-12 w-full bg-espresso px-4 text-ivory transition-colors hover:bg-vault max-sm:min-h-[52px] max-sm:text-base max-sm:font-medium"
        >
          Prikaži {browseProducts(props.products, props.state).length} proizvoda
        </button>
        <button
          onClick={() =>
            props.update({ ...emptyBrowse, view: props.state.view })
          }
          className="min-h-11 w-full underline underline-offset-4"
        >
          Ukloni sve filtere
        </button>
      </div>
    </div>
  );
}
