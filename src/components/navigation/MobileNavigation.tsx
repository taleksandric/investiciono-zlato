import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  Phone,
  UserRound,
} from "lucide-react";
import { navigation, url, type NavItem } from "../../data/navigation";
export function MobileNavigation({ onAccount }: { onAccount: () => void }) {
  const back = useRef<HTMLButtonElement>(null);
  const [path, setPath] = useState<NavItem[]>([]);
  const parent = path.at(-1);
  const items = parent?.children ?? navigation;
  useEffect(() => {
    if (path.length) back.current?.focus();
  }, [path]);
  const row = (item: NavItem, primary: boolean) => (
    <div
      key={item.label}
      className={`group flex items-center gap-2 ${primary ? "border-b border-sand/15 py-2" : "py-1"}`}
    >
      <a
        href={url(item.href)}
        className={`editorial-link flex min-h-11 flex-1 items-center ${primary ? "font-editorial text-[32px] leading-tight sm:text-4xl" : "text-[15px] text-sand"}`}
      >
        {item.label}
      </a>
      {item.children ? (
        <button
          onClick={() => setPath((p) => [...p, item])}
          className="icon-button shrink-0 text-sand"
          aria-label={`Otvori: ${item.label}`}
        >
          <ChevronRight size={19} strokeWidth={1.2} />
        </button>
      ) : (
        primary && (
          <ArrowUpRight
            aria-hidden="true"
            size={18}
            strokeWidth={1.2}
            className="mr-3 shrink-0 text-gold"
          />
        )
      )}
    </div>
  );
  return (
    <>
      <nav aria-label="Mobilna navigacija" className="flex-1">
        {parent ? (
          <>
            <button
              ref={back}
              onClick={() => setPath((p) => p.slice(0, -1))}
              className="mb-5 flex min-h-11 items-center gap-3 text-sm text-sand"
            >
              <ArrowLeft size={18} />
              Nazad
            </button>
            <p className="mb-3 text-[10px] tracking-[.23em] text-gold uppercase">
              Istražite kolekciju
            </p>
            <a
              href={url(parent.href)}
              className="mb-5 flex items-center justify-between gap-4 font-editorial text-[36px] leading-tight"
            >
              {parent.label}
              <ArrowUpRight size={20} className="shrink-0 text-gold" />
            </a>
            <a
              href={url(parent.href)}
              className="editorial-link mb-5 inline-flex min-h-11 items-center text-sm text-sand"
            >
              Pogledajte sve
            </a>
            <div key={parent.label} className="mobile-menu-level">
              {items.map((item) => row(item, true))}
            </div>
          </>
        ) : (
          <>
            <p className="mb-3 text-[10px] tracking-[.23em] text-gold">
              PLEMENITI METALI
            </p>
            <div className="mobile-menu-level">
              {items.slice(0, 3).map((item) => row(item, true))}
            </div>
            <a
              href={url("/zlatne-plocice.html")}
              className="relative my-7 flex h-32 items-end overflow-hidden bg-espresso p-4"
            >
              <img
                src="/images/hero/first-desktop-v2.webp"
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-right"
              />
              <span className="absolute inset-0 bg-linear-to-r from-vault/90 via-vault/40 to-transparent" />
              <span className="relative">
                <span className="mb-2 block text-[9px] tracking-[.2em] text-sand">
                  VAŠA PRVA INVESTICIJA
                </span>
                <span className="block font-editorial text-[27px]">
                  Počnite malim korakom.
                </span>
              </span>
              <ArrowUpRight
                className="relative ml-auto shrink-0 text-sand"
                size={18}
              />
            </a>
            <div className="grid grid-cols-2 gap-x-5 gap-y-1">
              {items.slice(3).map((item) => row(item, false))}
            </div>
          </>
        )}
      </nav>
      <div className="mt-7 border-t border-sand/20 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <button
            className="flex min-h-11 items-center gap-2 text-sm text-ivory"
            onClick={onAccount}
          >
            <UserRound size={16} strokeWidth={1.3} />
            Moj nalog
          </button>
          <a
            className="flex min-h-11 items-center gap-2 text-xs text-sand"
            href="tel:+381637709128"
          >
            <Phone size={15} strokeWidth={1.3} />
            +381 63 7709 128
          </a>
        </div>
        <p className="mt-3 text-[10px] tracking-[.14em] text-sand/60">
          BEOGRAD · NOVI SAD · NIŠ
        </p>
      </div>
    </>
  );
}
