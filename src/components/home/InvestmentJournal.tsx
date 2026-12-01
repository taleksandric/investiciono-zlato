import { useLayoutEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { blogArticles, blogListing } from "../../data/blogArticles";
import { FeaturedArticle } from "../blog/FeaturedArticle";
import { EditorialArticleCard } from "../blog/EditorialArticleCard";
import { revealJournal } from "../../animations/investmentJournal";
export function InvestmentJournal() {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (root.current) return revealJournal(root.current);
  }, []);
  return (
    <section
      id="investment-journal"
      ref={root}
      aria-labelledby="journal-title"
      className="bg-porcelain px-6 py-12 text-espresso md:px-12 lg:py-16 xl:px-20"
    >
      <div className="mx-auto max-w-[1800px]">
        <p
          data-journal-intro
          className="text-[13px] uppercase tracking-[.22em]"
        >
          INVESTMENT JOURNAL
        </p>
        <div className="mt-4 overflow-hidden pb-2">
          <h2
            id="journal-title"
            data-journal-heading
            className="font-editorial text-[42px] leading-[1.08] sm:text-[54px] xl:text-[64px]"
          >
            Znanje kao deo vaše{" "}
            <em className="font-normal text-gold">investicije.</em>
          </h2>
        </div>
        <p
          data-journal-intro
          className="mt-3 max-w-[760px] text-[17px] leading-relaxed lg:text-lg"
        >
          Analize tržišta, stručni uvidi i aktuelne teme iz sveta investicionog
          zlata.
        </p>
        <a
          data-journal-intro
          href={blogListing}
          className="group mt-3 inline-flex min-h-11 items-center gap-4 text-base"
        >
          <span className="border-b border-gold pb-1">
            Pogledajte sve članke
          </span>
          <ArrowRight
            size={19}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1.5 motion-reduce:transform-none"
          />
        </a>
        <div className="mt-7 grid gap-5 xl:grid-cols-[58%_1fr]">
          <FeaturedArticle article={blogArticles[0]} />
          <div className="grid gap-5">
            {blogArticles.slice(1, 3).map((article) => (
              <EditorialArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
        <div className="mt-8 border-t border-gold/20 pt-6">
          <p className="text-sm text-espresso/65">Još iz našeg bloga</p>
          <h3 className="mt-2 font-editorial text-[26px] leading-tight">
            <a className="hover:text-gold" href={blogArticles[3].href}>
              {blogArticles[3].title}
              <ArrowRight
                className="ml-3 inline"
                size={19}
                aria-hidden="true"
              />
            </a>
          </h3>
          <p className="mt-3 max-w-[820px] text-base leading-relaxed text-espresso/75">
            {blogArticles[3].excerpt}
          </p>
        </div>
      </div>
    </section>
  );
}
