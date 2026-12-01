import { useEffect, useRef, useState } from "react";
import { ArrowRight, MessagesSquare } from "lucide-react";
import {
  faqs,
  faqCategories,
  faqSource,
  type FaqCategory,
} from "../../data/faqs";
import { FaqAccordion } from "../faq/FaqAccordion";
import { FaqCategoryNavigation } from "../faq/FaqCategoryNavigation";
import { revealFaq } from "../../animations/faq";
export function FrequentlyAskedQuestions() {
  const [active, setActive] = useState<FaqCategory>("kupovina");
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);
  const root = useRef<HTMLElement>(null),
    gallery = useRef<HTMLDivElement>(null),
    transition = useRef<Animation | null>(null);
  useEffect(() => {
    if (root.current) return revealFaq(root.current);
  }, []);
  useEffect(() => {
    if (
      !gallery.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const animation = gallery.current.animate(
      [
        { opacity: 0.25, transform: "translateY(5px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 220, easing: "ease-out" },
    );
    return () => animation.cancel();
  }, [active]);
  useEffect(() => () => transition.current?.cancel(), []);
  const select = (category: FaqCategory) => {
    transition.current?.cancel();
    if (category === active) return;
    const update = () => {
      setActive(category);
      setOpenId(faqs.find((q) => q.category === category)?.id ?? null);
    };
    if (
      !gallery.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      update();
      return;
    }
    transition.current = gallery.current.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      { duration: 130, easing: "ease-in" },
    );
    transition.current.onfinish = update;
  };
  return (
    <section
      id="frequently-asked-questions"
      ref={root}
      aria-labelledby="faq-title"
      className="bg-porcelain px-6 py-14 text-espresso md:px-12 lg:py-16 xl:px-20"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="mx-auto max-w-[1100px] text-center">
          <p data-faq-intro className="text-[13px] uppercase tracking-[.22em]">
            ČESTA PITANJA
          </p>
          <div className="mt-3 overflow-hidden pb-2">
            <h2
              id="faq-title"
              data-faq-heading
              className="font-editorial text-[42px] leading-[1.08] sm:text-[54px] lg:text-[60px]"
            >
              Poverenje počinje{" "}
              <em className="font-normal text-gold">odgovorima.</em>
            </h2>
          </div>
          <p
            data-faq-intro
            className="mt-3 text-base leading-relaxed sm:text-lg"
          >
            Sve što želite da znate o kupovini investicionog zlata, na jednom
            mestu.
          </p>
        </div>
        <div className="mx-auto mt-7 max-w-[1050px]">
          <div data-faq-intro>
            <FaqCategoryNavigation active={active} onSelect={select} />
          </div>
          <div ref={gallery} className="mt-5">
            {faqCategories.map((category) => (
              <div
                key={category.id}
                id={`faq-category-${category.id}`}
                hidden={active !== category.id}
              >
                <FaqAccordion
                  items={faqs.filter((q) => q.category === category.id)}
                  openId={openId}
                  onToggle={(id) =>
                    setOpenId((current) => (current === id ? null : id))
                  }
                />
              </div>
            ))}
          </div>
          <div className="mt-5 text-center">
            <a
              href={faqSource}
              className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4"
            >
              Pogledajte sva pitanja <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="mt-7 text-center">
            <MessagesSquare
              size={38}
              strokeWidth={1.4}
              aria-hidden="true"
              className="mx-auto text-gold"
            />
            <h3 className="mt-3 font-editorial text-[32px] font-semibold">
              Imate dodatnih pitanja?
            </h3>
            <p className="mt-1 text-base">Naš tim vam stoji na raspolaganju.</p>
            <a
              href="https://investiciono-zlato.rs/contact"
              className="group mt-5 inline-flex min-h-14 items-center justify-center gap-6 bg-espresso px-8 text-base text-ivory transition-colors hover:bg-vault"
            >
              Kontaktirajte nas{" "}
              <ArrowRight
                size={20}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
