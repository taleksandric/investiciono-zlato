import { faqCategories, type FaqCategory } from "../../data/faqs";
export function FaqCategoryNavigation({
  active,
  onSelect,
}: {
  active: FaqCategory;
  onSelect: (id: FaqCategory) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Kategorije čestih pitanja"
      className="[scrollbar-width:none] [&::-webkit-scrollbar]:hidden overscroll-x-contain flex gap-2 overflow-x-auto pb-2 sm:justify-center sm:gap-3"
    >
      {faqCategories.map((category) => (
        <button
          key={category.id}
          type="button"
          aria-pressed={active === category.id}
          aria-controls={`faq-category-${category.id}`}
          onClick={() => onSelect(category.id)}
          className={`min-h-12 shrink-0 border px-5 text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso sm:px-7 ${active === category.id ? "border-espresso bg-espresso text-ivory" : "border-sand/70 bg-transparent text-espresso hover:border-gold"}`}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
