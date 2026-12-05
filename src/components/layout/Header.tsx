import { PriceUpdateStatus } from "./PriceUpdateStatus";
import { useEffect, useRef, useState } from "react";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  ChevronDown,
  X,
  Phone,
} from "lucide-react";
import { Panel } from "../ui/Panel";
import { MobileNavigation } from "../navigation/MobileNavigation";
import { MegaMenu } from "../navigation/MegaMenu";
import { SearchOverlay } from "../navigation/SearchOverlay";
import { MiniCart } from "../products/MiniCart";
import { url } from "../../data/navigation";
export type Overlay =
  | "review"
  | "gallery"
  | "filters"
  | "sort"
  | "menu"
  | "search"
  | "account"
  | "cart"
  | "quick"
  | "compare"
  | "consultation"
  | "customize"
  | null;
type Mega = "gold" | "silver" | "more" | null;
export function Header({
  solid = false,
  onObstructed,
  cart,
  cartReview = false,
  quantity,
  overlay,
  setOverlay,
  commerceContent,
}: {
  solid?: boolean;
  onObstructed: (v: boolean) => void;
  cart: Record<string, number>;
  cartReview?: boolean;
  quantity: (id: string, n: number) => void;
  overlay: Overlay;
  setOverlay: (v: Overlay) => void;
  commerceContent: import("react").ReactNode;
}) {
  const [mega, setMega] = useState<Mega>(null),
    [scrolled, setScrolled] = useState(false);
  const root = useRef<HTMLElement>(null),
    trigger = useRef<HTMLButtonElement | null>(null),
    closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const opener = useRef<HTMLElement | null>(null);
  const close = () => {
    setOverlay(null);
    opener.current = null;
  };
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const open = (panel: Overlay) => {
    if (!overlay) opener.current = document.activeElement as HTMLElement;
    setMega(null);
    setOverlay(panel);
  };
  useEffect(() => {
    if (overlay) setMega(null);
  }, [overlay]);
  useEffect(() => {
    onObstructed(!!overlay || !!mega);
  }, [overlay, mega, onObstructed]);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 24);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setMega(null);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mega) {
        setMega(null);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [mega]);
  useEffect(() => () => clearTimeout(closeTimer.current), []);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const resize = () =>
      document.documentElement.style.setProperty(
        "--header-height",
        `${el.getBoundingClientRect().height}px`,
      );
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();
    return () => observer.disconnect();
  }, []);
  const megaButton = (kind: NonNullable<Mega>, label: string) => (
    <button
      aria-expanded={mega === kind}
      aria-controls="mega-menu"
      className="flex min-h-12 items-center gap-2 whitespace-nowrap text-base transition-colors hover:text-sand"
      onMouseEnter={(e) => {
        clearTimeout(closeTimer.current);
        trigger.current = e.currentTarget;
        setMega(kind);
      }}
      onClick={(e) => {
        trigger.current = e.currentTarget;
        setMega(e.detail === 0 && mega === kind ? null : kind);
      }}
    >
      {label}
      <ChevronDown size={13} strokeWidth={1.4} />
    </button>
  );
  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 bg-ivory p-4 text-vault focus:translate-y-0"
      >
        Pređi na sadržaj
      </a>
      {mega && (
        <div
          className="menu-backdrop fixed inset-0 z-30 bg-vault/55"
          aria-hidden="true"
          onClick={() => setMega(null)}
        />
      )}
      <header
        ref={root}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${solid || scrolled || mega ? "bg-espresso" : "bg-gradient-to-b from-vault/70 to-transparent"}`}
        onMouseEnter={() => clearTimeout(closeTimer.current)}
        onMouseLeave={() => {
          closeTimer.current = setTimeout(() => {
            if (!root.current?.contains(document.activeElement)) setMega(null);
          }, 180);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setMega(null);
        }}
      >
        <div className="flex h-8 items-center justify-center bg-vault/90 px-6 lg:justify-end md:px-12 xl:px-20">
          <PriceUpdateStatus />
        </div>
        <div
          className={`mx-6 flex items-center justify-between gap-3 text-ivory transition-[height] duration-300 md:mx-12 xl:mx-20 ${scrolled ? "h-[70px] md:h-[78px]" : "h-[82px] md:h-[94px]"}`}
        >
          <button
            onClick={() => open("menu")}
            aria-label="Otvori meni"
            className="icon-button -ml-2 lg:hidden"
          >
            <Menu strokeWidth={1.3} size={23} />
          </button>
          <a
            href="/"
            aria-label="Zlatni Standard — početna"
            className="mr-auto shrink-0 lg:mr-4"
          >
            <img
              src="/images/logo-original.png"
              alt="Zlatni Standard"
              width="220"
              height="92"
              className="h-auto w-[120px] sm:w-[136px] lg:w-[145px] xl:w-[154px]"
            />
          </a>
          <nav
            aria-label="Glavna navigacija"
            className="hidden items-center gap-6 lg:flex xl:gap-9"
          >
            {megaButton("gold", "Investiciono zlato")}
            {megaButton("silver", "Investiciono srebro")}
            <a className="nav-link" href={url("/cena-zlata")}>
              Cena zlata
            </a>
            <a
              className="nav-link hidden xl:inline-flex"
              href={url("/blog.html")}
            >
              Blog
            </a>
            <a className="nav-link" href={url("/contact")}>
              Kontakt
            </a>
            {megaButton("more", "Više")}
          </nav>
          <div className="flex items-center gap-0 lg:ml-4 lg:border-l lg:border-sand/25 lg:pl-4 xl:gap-2">
            <button
              className="icon-button"
              aria-label="Pretraži"
              onClick={() => open("search")}
            >
              <Search size={20} strokeWidth={1.3} />
            </button>
            <button
              className="icon-button hidden sm:inline-flex"
              aria-label="Moj nalog"
              onClick={() => open("account")}
            >
              <UserRound size={20} strokeWidth={1.3} />
            </button>
            <button
              className="icon-button relative"
              aria-label={`Korpa, ${count} proizvoda`}
              onClick={() => open("cart")}
            >
              <ShoppingBag size={20} strokeWidth={1.3} />
              <span className="absolute -right-0.5 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] text-ivory">
                {count}
              </span>
            </button>
          </div>
        </div>
        {mega && (
          <div
            id="mega-menu"
            className="mega-reveal absolute inset-x-0 top-full hidden max-h-[calc(100dvh-var(--header-height,126px))] overflow-y-auto bg-porcelain text-espresso lg:block"
          >
            <button
              className="icon-button absolute right-3 top-2"
              onClick={() => {
                setMega(null);
                trigger.current?.focus();
              }}
              aria-label="Zatvori podmeni"
            >
              <X size={18} />
            </button>
            <MegaMenu key={mega} kind={mega} />
          </div>
        )}
      </header>
      {overlay && (
        <Panel
          fullscreen={overlay === "gallery"}
          filtering={overlay === "filters" || overlay === "sort"}
          sheet={overlay === "filters" || overlay === "sort"}
          compact={
            overlay === "gallery" ||
            overlay === "filters" ||
            overlay === "sort" ||
            overlay === "quick" ||
            overlay === "customize" ||
            overlay === "consultation"
          }
          consultation={overlay === "consultation"}
          navigation={overlay === "menu"}
          title={
            {
              review: "Napišite recenziju",
              gallery: "Galerija proizvoda",
              filters: "Filteri",
              sort: "Sortiraj po",
              menu: "Istražite Zlatni Standard",
              search: "Pronađite svoju vrednost",
              account: "Dobro došli.",
              cart: "Vaša korpa",
              quick: "Brzi pregled proizvoda",
              customize: "Prilagodite kombinaciju",
              compare: "Poređenje proizvoda",
              consultation: "Razgovarajmo o vašoj kupovini.",
            }[overlay]
          }
          onClose={close}
          count={overlay === "cart" ? count : undefined}
          returnFocus={opener.current}
          wide={overlay === "search" || overlay === "compare"}
        >
          {(overlay === "review" ||
            overlay === "gallery" ||
            overlay === "filters" ||
            overlay === "sort" ||
            overlay === "consultation" ||
            overlay === "quick" ||
            overlay === "compare" ||
            overlay === "customize") &&
            commerceContent}
          {overlay === "menu" && (
            <MobileNavigation onAccount={() => open("account")} />
          )}
          {overlay === "search" && (
            <SearchOverlay
              onAdd={(id) => {
                quantity(id, (cart[id] ?? 0) + 1);
                open("cart");
              }}
            />
          )}
          {overlay === "cart" && (
            <MiniCart
              key={String(cartReview)}
              initialStage={cartReview ? "checkout" : "cart"}
              cart={cart}
              setQuantity={quantity}
            />
          )}
          {overlay === "account" && (
            <>
              <p className="mb-8 text-lg leading-relaxed text-espresso/75">
                Vaše porudžbine i podaci, na jednom mestu.
              </p>
              <a
                className="mb-4 bg-espresso px-6 py-4 text-center text-ivory hover:bg-vault"
                href={url("/customer/account/login/")}
              >
                Prijavite se
              </a>
              <a
                className="border border-gold/40 px-6 py-4 text-center"
                href={url("/customer/account/create/")}
              >
                Kreirajte nalog
              </a>
              <p className="mt-6 text-sm text-espresso/60">
                Prijava i registracija se nastavljaju na zvaničnom sajtu.
              </p>
              <a
                className="mt-12 flex items-center gap-3"
                href="tel:+381637709128"
              >
                <Phone size={18} />
                +381 63 7709 128
              </a>
            </>
          )}
        </Panel>
      )}
    </>
  );
}
