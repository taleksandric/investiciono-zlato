import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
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
                className="mt-2 h-11 w-full border border-gold/30 bg-porcelain px-3"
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
    <div className="space-y-1">
      {options.map((value) => {
        const count = browseProducts(products, {
          ...state,
          [group]: [value],
        }).length;
        return (
          <label
            key={value}
            className="flex min-h-11 cursor-pointer items-center gap-3 text-base"
          >
            <input
              type="checkbox"
              checked={state[group].includes(value)}
              onChange={() =>
                update({
                  [group]: state[group].includes(value)
                    ? state[group].filter((x) => x !== value)
                    : [...state[group], value],
                })
              }
              className="h-5 w-5 accent-[#352A23]"
            />
            <span className="flex-1">
              {group === "weight"
                ? value.replace(".", ",") + " g"
                : group === "availability"
                  ? value === "available"
                    ? "Lager opcija"
                    : "Na upit / avansno"
                  : value}
            </span>
            <span className="text-sm text-espresso/55">{count}</span>
          </label>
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
    <div ref={root} className="relative">
      <button
        ref={button}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex min-h-12 items-center gap-3 border border-gold/25 px-4 text-sm"
      >
        {label}
        <ChevronDown size={18} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-20 mt-2 max-h-80 w-72 overflow-y-auto border border-gold/25 bg-porcelain p-5">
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
      <p className="mb-4 text-sm">
        Aktivni filteri: {activeCount(props.state)}
      </p>
      <div className="min-h-0 flex-1 overflow-auto">
        {filterGroups.map(([group, label]) => (
          <details key={group} open className="border-t border-gold/20 py-4">
            <summary className="cursor-pointer py-2 text-lg">{label}</summary>
            <div className="py-3">
              <FilterFields group={group} {...props} />
            </div>
          </details>
        ))}
      </div>
      <div className="sticky bottom-0 space-y-2 border-t border-gold/25 bg-porcelain py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <button
          onClick={props.close}
          className="min-h-12 w-full bg-espresso px-4 text-ivory"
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
