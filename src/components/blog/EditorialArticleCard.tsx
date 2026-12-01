import { ArrowRight } from "lucide-react";
import type { BlogArticle } from "../../data/blogArticles";
export function EditorialArticleCard({ article }: { article: BlogArticle }) {
  return (
    <article
      data-journal-secondary
      className="min-w-0 border border-gold/20 bg-porcelain"
    >
      <a
        href={article.href}
        aria-labelledby={`journal-${article.id}`}
        className="group grid h-full sm:grid-cols-[43%_57%] xl:grid-cols-[38%_62%] 2xl:grid-cols-[43%_57%] focus-visible:outline-2 focus-visible:outline-gold"
      >
        <div className="relative min-h-[210px] overflow-hidden sm:min-h-[240px]">
          <img
            src={`/images/blog/${article.image}.webp`}
            alt={article.alt}
            width="1536"
            height="1024"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transform-none"
          />
        </div>
        <div className="flex flex-col items-start px-5 py-5 xl:px-6">
          <p className="text-[13px] leading-relaxed text-espresso/65">
            Ažurirano{" "}
            <time dateTime={article.updated!}>{article.dateLabel}</time>
          </p>
          <h3
            id={`journal-${article.id}`}
            className="mt-3 font-editorial text-[27px] leading-[1.12] 2xl:text-[30px]"
          >
            {article.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-espresso/75">
            {article.excerpt}
          </p>
          <span className="mt-auto inline-flex min-h-11 items-center gap-3 pt-4 text-[15px]">
            <span className="border-b border-gold/50 pb-1 transition-colors group-hover:border-espresso">
              Pročitajte članak
            </span>
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="shrink-0 transition-transform group-hover:translate-x-1.5 motion-reduce:transform-none"
            />
          </span>
        </div>
      </a>
    </article>
  );
}
