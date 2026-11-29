import { goldCategories, infoLinks, url } from "../../data/navigation";
import { products } from "../../data/products";
export function MegaMenu({ kind }: { kind: "gold" | "silver" | "more" }) {
  return (
    <div className="grid grid-cols-4 gap-10 px-12 py-10 xl:px-20">
      {kind === "gold" ? (
        <>
          {goldCategories.slice(0, 3).map((group) => (
            <div key={group.label}>
              <a href={url(group.href)} className="font-editorial text-3xl">
                {group.label}
              </a>
              <ul className="mt-5 space-y-3">
                {group.children?.map((c) => (
                  <li key={c.href}>
                    <a
                      href={url(c.href)}
                      className="text-base text-espresso/75 hover:text-gold"
                    >
                      {c.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="border-l border-gold/25 pl-8">
            <p className="mb-5 text-xs tracking-[.2em] text-gold">
              POSEBAN IZBOR
            </p>
            {goldCategories.slice(3).map((c) => (
              <a
                href={url(c.href)}
                key={c.href}
                className="mb-5 block text-lg hover:text-gold"
              >
                {c.label}
              </a>
            ))}
            <img
              src="/images/products/gold-1g.png"
              alt="C. Hafner zlatna pločica"
              width="130"
              height="130"
              className="mt-6 h-32 w-32 object-contain mix-blend-multiply"
            />
          </div>
        </>
      ) : kind === "silver" ? (
        <>
          <div>
            <p className="text-xs tracking-[.2em] text-gold">
              INVESTICIONO SREBRO
            </p>
            <a
              className="mt-5 block font-editorial text-4xl"
              href={url("/investiciono-srebro.html")}
            >
              Istražite celu kolekciju
            </a>
            <p className="mt-5 text-espresso/65">
              Srebrne poluge iz aktuelne ponude.
            </p>
          </div>
          <div className="col-span-2 flex items-center gap-8">
            <img
              width="170"
              height="170"
              src={products[1].image}
              alt={products[1].name}
              className="h-40 w-40 object-contain mix-blend-multiply"
            />
            <a className="font-editorial text-3xl" href={products[1].href}>
              Engelhard
              <br />
              Srebrna poluga 10 oz
            </a>
          </div>
          <a
            href={url("/contact")}
            className="self-center border-l border-gold/25 pl-8 text-lg"
          >
            Pomoć pri izboru
            <br />
            <span className="mt-3 block text-sm text-espresso/65">
              Razgovarajte sa našim timom.
            </span>
          </a>
        </>
      ) : (
        <>
          {infoLinks.map((c) => (
            <div key={c.label}>
              <a className="font-editorial text-3xl" href={url(c.href)}>
                {c.label}
              </a>
              {c.children?.map((child) => (
                <a
                  key={child.href}
                  href={url(child.href)}
                  className="mt-4 block text-espresso/65"
                >
                  {child.label}
                </a>
              ))}
            </div>
          ))}
        </>
      )}
    </div>
  );
}
