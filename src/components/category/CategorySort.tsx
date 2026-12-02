import { useEffect, useRef, useState } from "react";
import { ArrowDownWideNarrow, Check, ChevronDown } from "lucide-react";
import { sorts } from "../../utils/categoryBrowsing";
export function CategorySort({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  return (
    <div
      ref={root}
      className="relative min-w-0 flex-1 lg:flex-none"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key) && open) {
          e.preventDefault();
          const options = Array.from(
            root.current?.querySelectorAll<HTMLButtonElement>(
              "[data-sort-option]",
            ) ?? [],
          );
          const index = options.indexOf(
            document.activeElement as HTMLButtonElement,
          );
          const next =
            e.key === "Home"
              ? 0
              : e.key === "End"
                ? options.length - 1
                : (index + (e.key === "ArrowUp" ? -1 : 1) + options.length) %
                  options.length;
          options[next]?.focus();
        }
        if (e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        aria-label={`Sortiranje: ${sorts.find(([key]) => key === value)?.[1]}`}
        aria-expanded={open}
        aria-controls="category-sort-options"
        onClick={() => setOpen(!open)}
        className="flex h-12 w-full items-center justify-between gap-2 border border-gold/25 bg-porcelain px-3 text-[15px] lg:min-w-56 lg:px-4"
      >
        <ArrowDownWideNarrow size={18} className="shrink-0" />
        <span className="sm:hidden">Sortiranje</span>
        <span className="hidden truncate sm:inline">
          {sorts.find(([key]) => key === value)?.[1]}
        </span>
        <ChevronDown size={15} className="shrink-0" />
      </button>
      {open && (
        <div
          id="category-sort-options"
          aria-label="Sortiranje"
          className="absolute right-0 top-full z-30 mt-2 w-[min(300px,calc(100vw-40px))] border border-gold/25 bg-porcelain p-2 shadow-lg"
        >
          <p className="px-3 py-2 text-xs uppercase tracking-[.16em] text-espresso/60">
            Sortirajte proizvode
          </p>
          {sorts.map(([key, label]) => (
            <button
              key={key}
              data-sort-option
              aria-pressed={key === value}
              onClick={() => {
                onChange(key);
                setOpen(false);
                trigger.current?.focus();
              }}
              className={`flex min-h-11 w-full items-center justify-between gap-3 px-3 text-left text-sm transition-colors hover:bg-sand/20 ${key === value ? "bg-sand/25 text-espresso" : "text-espresso/75"}`}
            >
              {label}
              {key === value && (
                <Check size={16} className="shrink-0 text-gold" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
