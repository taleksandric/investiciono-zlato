import { useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { goldCategories, infoLinks, url } from "../../data/navigation";
import { products } from "../../data/products";
import { editorial, type EditorialKey } from "../../data/editorial";
export function MegaMenu({ kind }: { kind: "gold" | "silver" | "more" }) {
  const [selected, setSelected] = useState<EditorialKey>(
    kind === "silver" ? "silver" : "gold",
  );
  const [loaded, setLoaded] = useState<Set<EditorialKey>>(
    () => new Set([selected]),
  );
  const feature = editorial[selected];
  const select = (key: EditorialKey) => {
    setSelected(key);
    setLoaded((v) => new Set([...v, key]));
  };
  if (kind === "more")
    return (
      <div className="px-10 py-8 xl:px-20">
        <p className="mb-5 text-xs uppercase tracking-[.18em] text-espresso/60">
          Zlatni Standard
        </p>
        <div className="grid grid-cols-3 gap-x-12">
          {infoLinks.map((item) => (
            <div
              key={item.href}
              className="menu-column border-b border-gold/20 py-4"
            >
              <a
                href={url(item.href)}
                className="group flex min-h-11 items-center justify-between font-editorial text-[28px]"
              >
                {item.label}
                <ArrowUpRight
                  size={18}
                  className="text-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              {item.children?.map((child) => (
                <a
                  key={child.href}
                  href={url(child.href)}
                  className="editorial-link mr-5 inline-flex min-h-9 items-center text-sm text-espresso/65"
                >
                  {child.label}
                </a>
              ))}
            </div>
          ))}
        </div>
        <a
          href="tel:+381637709128"
          className="mt-5 inline-flex min-h-11 items-center gap-5 text-sm text-espresso/70"
        >
          Pomoć pri izboru <span>+381 63 7709 128</span>
        </a>
      </div>
    );
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_30%] gap-9 px-12 py-9 xl:gap-14 xl:px-20 xl:py-11">
      <div className="flex min-w-0 flex-col">
        <div className="mb-7 flex items-center justify-between border-b border-gold/20 pb-4">
          <p className="text-xs tracking-[.17em] text-espresso/65">
            {kind === "gold"
              ? "KOLEKCIJA ZLATA"
              : kind === "silver"
                ? "KOLEKCIJA SREBRA"
                : "ZLATNI STANDARD"}
          </p>
          <a
            className="editorial-link text-sm"
            href={url(
              kind === "silver"
                ? "/investiciono-srebro.html"
                : kind === "gold"
                  ? "/zlatne-poluge.html"
                  : "/o-nama",
            )}
          >
            Pogledajte sve <ArrowUpRight className="ml-1 inline h-3 w-3" />
          </a>
        </div>
        {kind === "gold" ? (
          <div className="grid grid-cols-3 gap-7 xl:gap-10">
            {goldCategories.slice(0, 3).map((group, index) => {
              const key: EditorialKey = ["coins", "gold", "first"][
                index
              ] as EditorialKey;
              return (
                <div
                  key={group.label}
                  className="menu-column"
                  style={
                    { "--column-delay": `${index * 60}ms` } as CSSProperties
                  }
                  onMouseEnter={() => select(key)}
                  onFocus={() => select(key)}
                >
                  <a
                    href={url(group.href)}
                    className="editorial-link font-editorial text-[27px] xl:text-[31px]"
                  >
                    {group.label}
                  </a>
                  <p className="mb-3 mt-5 text-[11px] tracking-[.13em] text-espresso/55">
                    {index === 0 ? "KLASIČNE KOLEKCIJE" : "PO GRAMAŽI"}
                  </p>
                  <ul
                    className={
                      index === 0
                        ? "space-y-1"
                        : "grid grid-cols-2 gap-x-3 gap-y-1"
                    }
                  >
                    {group.children?.map((c) => (
                      <li key={c.href}>
                        <a
                          className="editorial-link inline-flex min-h-9 items-center text-[15px] text-espresso/80 hover:text-espresso"
                          href={url(c.href)}
                          aria-label={c.label}
                        >
                          {index === 0
                            ? c.label
                            : c.label
                                .replace("Zlatna poluga ", "")
                                .replace("Zlatna pločica ", "")}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <a
                    className="editorial-link mt-4 inline-flex min-h-9 items-center gap-2 text-sm"
                    href={url(group.href)}
                  >
                    Pogledajte sve
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              );
            })}
          </div>
        ) : kind === "silver" ? (
          <div className="grid grid-cols-2 gap-8">
            <div className="menu-column">
              <a
                href={url("/investiciono-srebro.html")}
                className="font-editorial text-4xl leading-tight"
              >
                Srebro, u svojoj
                <br />
                najčistijoj formi.
              </a>
              <p className="mt-5 max-w-xs text-base leading-relaxed text-espresso/70">
                Istražite aktuelnu ponudu srebrnih poluga i izaberite gramažu za
                sebe.
              </p>
            </div>
            <div className="menu-column">
              <p className="mb-5 text-xs tracking-[.15em] text-espresso/60">
                IZDVOJENO IZ PONUDE
              </p>
              <a
                href={products[1].href}
                className="editorial-link block text-lg"
              >
                Engelhard · 10 trojskih unci
              </a>
              <a
                className="editorial-link mt-6 inline-block text-sm"
                href={url("/investiciono-srebro.html")}
              >
                Sve srebrne poluge <ArrowUpRight size={13} className="inline" />
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-x-8 gap-y-6">
            {infoLinks.map((c, i) => (
              <div
                className="menu-column"
                key={c.href}
                style={{ "--column-delay": `${i * 35}ms` } as CSSProperties}
              >
                <a
                  href={url(c.href)}
                  className="editorial-link font-editorial text-3xl"
                >
                  {c.label}
                </a>
                {c.children?.map((child) => (
                  <a
                    key={child.href}
                    href={url(child.href)}
                    className="editorial-link mt-2 block text-sm text-espresso/70"
                  >
                    {child.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        )}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-5 pt-8">
          {kind === "gold" ? (
            <div className="flex flex-wrap gap-7">
              {(["royal", "gift"] as const).map((key) => (
                <a
                  key={key}
                  href={editorial[key].href}
                  onMouseEnter={() => select(key)}
                  onFocus={() => select(key)}
                  className="group border-t border-gold/30 pt-4 text-base"
                >
                  {editorial[key].title}
                  <ArrowUpRight
                    size={15}
                    className="ml-4 inline transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              ))}
            </div>
          ) : (
            <a className="editorial-link text-base" href={url("/contact")}>
              Pomoć pri izboru
            </a>
          )}
          <a href="tel:+381637709128" className="text-sm text-espresso/65">
            +381 63 7709 128
          </a>
        </div>
      </div>
      <a
        href={feature.href}
        className="group relative min-h-[360px] overflow-hidden bg-vault text-ivory xl:min-h-[400px]"
        aria-label={`Istražite: ${feature.title}`}
      >
        {[...loaded].map((key) => (
          <img
            key={key}
            src={editorial[key].image}
            alt=""
            width="800"
            height="1000"
            className={`absolute inset-0 h-full w-full object-cover object-[78%_center] transition-opacity duration-700 ${key === selected ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-vault/65 via-transparent to-vault/85" />
        <div className="absolute inset-x-7 top-7">
          <p className="text-xs tracking-[.13em] text-sand">ODABRANO ZA VAS</p>
          <p className="mt-3 font-editorial text-4xl">{feature.title}</p>
          <p className="mt-2 text-sm text-ivory/75">{feature.caption}</p>
        </div>
        <span className="absolute inset-x-7 bottom-7 flex items-center justify-between text-sm">
          Istražite kolekciju
          <ArrowUpRight
            size={20}
            strokeWidth={1.2}
            className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </span>
      </a>
    </div>
  );
}
