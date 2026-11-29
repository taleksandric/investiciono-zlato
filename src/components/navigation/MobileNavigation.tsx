import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronRight, Phone, UserRound } from "lucide-react";
import { navigation, url, type NavItem } from "../../data/navigation";
export function MobileNavigation({ onAccount }: { onAccount: () => void }) {
  const back = useRef<HTMLButtonElement>(null);
  const [path, setPath] = useState<NavItem[]>([]);
  const parent = path.at(-1);
  const items = parent?.children ?? navigation;
  useEffect(() => {
    if (path.length) back.current?.focus();
  }, [path]);
  return (
    <>
      <nav aria-label="Mobilna navigacija">
        {parent && (
          <>
            <button
              ref={back}
              onClick={() => setPath((p) => p.slice(0, -1))}
              className="mb-6 flex min-h-11 items-center gap-3 text-sm"
            >
              <ArrowLeft size={18} />
              Nazad
            </button>
            <a
              className="mb-4 block font-editorial text-3xl underline decoration-gold underline-offset-8"
              href={url(parent.href)}
            >
              Sve: {parent.label}
            </a>
          </>
        )}
        {items.map((item) => (
          <div
            className="flex items-center border-b border-gold/20"
            key={item.label}
          >
            <a href={url(item.href)} className="flex-1 py-5 text-lg">
              {item.label}
            </a>
            {item.children && (
              <button
                onClick={() => setPath((p) => [...p, item])}
                className="icon-button"
                aria-label={`Otvori: ${item.label}`}
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>
        ))}
      </nav>
      <div className="mt-10 space-y-5">
        <button
          className="flex min-h-11 items-center gap-3"
          onClick={onAccount}
        >
          <UserRound size={19} />
          Moj nalog
        </button>
        <a
          className="flex min-h-11 items-center gap-3"
          href="tel:+381637709128"
        >
          <Phone size={18} />
          +381 63 7709 128
        </a>
      </div>
    </>
  );
}
