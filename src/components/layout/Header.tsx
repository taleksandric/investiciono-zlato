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
type Overlay = "menu" | "search" | "account" | "cart" | null;
type Mega = "gold" | "silver" | "more" | null;
export function Header({
  onObstructed,
}: {
  onObstructed: (v: boolean) => void;
}) {
  const [overlay, setOverlay] = useState<Overlay>(null),
    [mega, setMega] = useState<Mega>(null),
    [scrolled, setScrolled] = useState(false),
    [cart, setCart] = useState<Record<string, number>>({});
  const root = useRef<HTMLElement>(null),
    trigger = useRef<HTMLButtonElement | null>(null),
    closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const close = () => setOverlay(null);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const open = (panel: Overlay) => {
    setMega(null);
    setOverlay(panel);
  };
  const quantity = (id: string, n: number) =>
    setCart((c) => ({ ...c, [id]: Math.max(0, Math.min(99, n)) }));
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
        setMega(mega === kind ? null : kind);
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
      <header
        ref={root}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${scrolled || mega ? "bg-espresso shadow-lg" : "bg-gradient-to-b from-vault/70 to-transparent"}`}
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
        <div
          className={`mx-6 flex items-center justify-between gap-3 border-b border-sand/20 text-ivory transition-[height] duration-300 md:mx-12 xl:mx-20 ${scrolled ? "h-[76px] md:h-[88px]" : "h-[88px] md:h-[108px]"}`}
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
              className="h-auto w-[142px] sm:w-[172px] lg:w-[174px] xl:w-[190px]"
            />
          </a>
          <nav
            aria-label="Glavna navigacija"
            className="hidden items-center gap-5 lg:flex xl:gap-8"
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
              <Search size={22} strokeWidth={1.3} />
            </button>
            <button
              className="icon-button hidden sm:inline-flex"
              aria-label="Moj nalog"
              onClick={() => open("account")}
            >
              <UserRound size={22} strokeWidth={1.3} />
            </button>
            <button
              className="icon-button relative"
              aria-label={`Korpa, ${count} proizvoda`}
              onClick={() => open("cart")}
            >
              <ShoppingBag size={22} strokeWidth={1.3} />
              <span className="absolute -right-0.5 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] text-ivory">
                {count}
              </span>
            </button>
          </div>
        </div>
        {mega && (
          <div
            id="mega-menu"
            className="relative hidden border-b border-gold/30 bg-porcelain text-espresso lg:block"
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
            <MegaMenu kind={mega} />
          </div>
        )}
      </header>
      {overlay && (
        <Panel
          key={overlay}
          title={
            {
              menu: "Istražite Zlatni Standard",
              search: "Pronađite svoju vrednost",
              account: "Dobro došli.",
              cart: "Vaša korpa",
            }[overlay]
          }
          onClose={close}
          wide={overlay === "search"}
        >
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
              cart={cart}
              setQuantity={quantity}
              onExplore={() => open("search")}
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
