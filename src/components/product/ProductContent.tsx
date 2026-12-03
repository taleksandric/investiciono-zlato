import { productReadingLinks } from "../../data/product/education";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Product } from "../../data/products";
import type { ProductDetail } from "../../data/product/types";
import type { CommerceProps } from "../../pages/CategoryPage";
import content from "../../data/product/content.json";
import { manufacturers } from "../../data/manufacturers";
import { commerceProducts } from "../../data/categories";
import { faqs } from "../../data/faqs";
import { blogArticles } from "../../data/blogArticles";
import { productRecommendations } from "../../utils/productContent.mjs";
import { revealProductContent } from "../../animations/productContent";
import { ProductContentNavigation } from "./ProductContentNavigation";
import { ProductTechnicalSpecifications } from "./ProductTechnicalSpecifications";
import { ProductEditorialDescription } from "./ProductEditorialDescription";
import { ProductManufacturerStory } from "./ProductManufacturerStory";
import { ProductRecommendations } from "./ProductRecommendations";
import { ProductReviews } from "./ProductReviews";
import { FaqAccordion } from "../faq/FaqAccordion";
import { EditorialArticleCard } from "../blog/EditorialArticleCard";
export function ProductContent({
  product,
  detail,
  commerce,
  onReview,
}: {
  product: Product;
  detail: ProductDetail;
  commerce: CommerceProps;
  onReview: () => void;
}) {
  const data = content[detail.id as keyof typeof content];
  const brand = manufacturers.find((m) => m.id === data?.manufacturerId);
  const history = detail.sections.find((s) => s.title === "Istorija");
  const why = detail.sections.find((s) => s.title === "Zašto kupiti");
  const groups = useMemo(
    () => productRecommendations(product, commerceProducts),
    [product],
  );
  const anchors = useMemo(
    () => [
      ...(data?.attributes.length
        ? [{ id: "specifikacije", label: "Specifikacije" }]
        : []),
      ...(detail.descriptionHtml
        ? [{ id: "o-proizvodu", label: "O proizvodu" }]
        : []),
      ...(brand && history?.html
        ? [{ id: "proizvodjac", label: "Proizvođač" }]
        : []),
      ...(groups.length
        ? [{ id: "povezani-proizvodi", label: "Povezani proizvodi" }]
        : []),
      { id: "recenzije", label: "Recenzije" },
    ],
    [data, detail.descriptionHtml, brand, history, groups],
  );
  const root = useRef<HTMLDivElement>(null),
    [openFaq, setOpenFaq] = useState<string | null>(null);
  useEffect(
    () => (root.current ? revealProductContent(root.current) : undefined),
    [],
  );
  const gold = product.metal === "gold";
  return (
    <div ref={root}>
      <ProductContentNavigation items={anchors} />
      {!!data?.attributes.length && (
        <ProductTechnicalSpecifications attributes={data.attributes} />
      )}
      {!!detail.descriptionHtml && (
        <ProductEditorialDescription
          detail={detail}
          gold={gold}
          headings={data?.specHeading ?? []}
        />
      )}
      {brand && history?.html && (
        <ProductManufacturerStory
          manufacturer={brand}
          html={history.html}
          why={why}
        />
      )}
      {!!groups.length && (
        <ProductRecommendations groups={groups} commerce={commerce} />
      )}
      <ProductReviews reviews={data?.reviews ?? []} onWrite={onReview} />
      {gold && (
        <section id="product-faq" className="px-5 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-[1100px]">
            <p className="mb-3 text-xs uppercase tracking-[.18em] text-espresso/60">
              Pre kupovine
            </p>
            <h2
              data-product-reveal
              className="mb-7 font-editorial text-[38px] leading-[1.08] md:text-[52px]"
            >
              Odgovori na vaša pitanja.
            </h2>
            <FaqAccordion
              items={faqs.filter((f) =>
                ["faq-19", "faq-20", "faq-32"].includes(f.id),
              )}
              openId={openFaq}
              onToggle={(id) => setOpenFaq(openFaq === id ? null : id)}
            />
          </div>
        </section>
      )}
      {gold && (
        <section
          id="product-articles"
          className="bg-porcelain px-5 py-12 md:px-10 md:py-16"
        >
          <div className="mx-auto max-w-[1268px]">
            <p className="mb-3 text-xs uppercase tracking-[.18em] text-espresso/60">
              Znanje pre odluke
            </p>
            <h2
              data-product-reveal
              className="mb-8 font-editorial text-[38px] leading-[1.08] md:text-[52px]"
            >
              Za promišljen izbor.
            </h2>
            <div className="grid gap-5 xl:grid-cols-2">
              {blogArticles
                .filter((a) => ["formats", "denominations"].includes(a.id))
                .map((article) => (
                  <EditorialArticleCard key={article.id} article={article} />
                ))}
            </div>
            <div className="mt-8 flex flex-col items-start gap-3 text-base">
              {blogArticles
                .filter((a) => ["portfolio", "spread"].includes(a.id))
                .map((a) => (
                  <a
                    key={a.id}
                    href={a.href}
                    className="min-h-11 underline decoration-gold underline-offset-4"
                  >
                    {a.title} ↗
                  </a>
                ))}
              {productReadingLinks.map((a) => (
                <a
                  key={a.href}
                  className="min-h-11 underline decoration-gold underline-offset-4"
                  href={a.href}
                >
                  {a.title} ↗
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
