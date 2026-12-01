import { ArrowRight } from "lucide-react";
import type { BlogArticle } from "../../data/blogArticles";
export function FeaturedArticle({ article }: { article: BlogArticle }) {
  return (
    <article
      data-journal-feature
      className="relative isolate flex min-h-[490px] overflow-hidden bg-vault text-ivory sm:min-h-[520px] lg:min-h-[560px]"
    >
      <a
        href={article.href}
        aria-labelledby={`journal-${article.id}`}
        className="group relative flex flex-1 flex-col justify-end px-6 py-8 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-sand sm:px-9 sm:py-10"
      >
        <div
          data-journal-curtain
          className="absolute inset-0 -z-20 overflow-hidden"
        >
          <img
            src={`/images/blog/${article.image}.webp`}
            alt={article.alt}
            width="1536"
            height="1024"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[65%_center] transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transform-none"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-vault/85 via-vault/45 to-vault/10"
        />
        <div data-journal-feature-copy className="max-w-[600px]">
          <p className="text-[13px] uppercase tracking-[.15em] text-sand">
            {article.category}
          </p>
          <h3
            id={`journal-${article.id}`}
            className="mt-4 font-editorial text-[34px] leading-[1.08] sm:text-[40px] xl:text-[44px]"
          >
            {article.title}
          </h3>
          <p className="mt-5 text-base leading-relaxed text-ivory/90 sm:text-[17px]">
            {article.excerpt}
          </p>
          <p className="mt-4 text-[13px] text-sand">
            Ažurirano{" "}
            <time dateTime={article.updated!}>{article.dateLabel}</time>
          </p>
          <span className="mt-5 inline-flex min-h-11 items-center gap-4 text-base">
            <span className="border-b border-sand/60 pb-1 transition-colors group-hover:border-ivory">
              Pročitajte članak
            </span>
            <ArrowRight
              size={20}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1.5 motion-reduce:transform-none"
            />
          </span>
        </div>
      </a>
    </article>
  );
}
