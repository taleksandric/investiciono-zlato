import type { Faq } from "../../data/faqs";
function FaqItem({
  item,
  open,
  onToggle,
}: {
  item: Faq;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <article
      data-faq-row
      className={`border-b border-sand/45 transition-colors duration-300 ${open ? "bg-sand/15" : "bg-transparent"}`}
    >
      <h3>
        <button
          type="button"
          id={`${item.id}-question`}
          aria-expanded={open}
          aria-controls={`${item.id}-answer`}
          onClick={onToggle}
          className="group flex min-h-[72px] w-full items-center justify-between gap-5 px-4 py-4 text-left font-editorial text-[22px] font-semibold leading-[1.2] text-espresso transition-colors hover:text-[#89692F] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold sm:px-6"
        >
          <span>{item.question}</span>
          <svg
            aria-hidden="true"
            width="36"
            height="36"
            viewBox="0 0 36 36"
            className="shrink-0 text-gold"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M8 18h20" />
            <path
              d="M18 8v20"
              className={`origin-center transition-transform duration-300 motion-reduce:transition-none ${open ? "scale-y-0" : "scale-y-100"}`}
            />
          </svg>
        </button>
      </h3>
      <div
        id={`${item.id}-answer`}
        role="region"
        aria-labelledby={`${item.id}-question`}
        aria-hidden={!open}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-[350ms] ease-out motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className={`space-y-3 px-4 pb-6 text-base leading-[1.75] text-espresso/85 transition-transform duration-[350ms] motion-reduce:transition-none sm:px-6 sm:text-[17px] [&_a]:underline [&_a]:underline-offset-4 [&_p+p]:mt-3 ${open ? "translate-y-0" : "-translate-y-1"}`}
            dangerouslySetInnerHTML={{ __html: item.answerHtml }}
          />
        </div>
      </div>
    </article>
  );
}
export function FaqAccordion({
  items,
  openId,
  onToggle,
}: {
  items: Faq[];
  openId: string | null;
  onToggle: (id: string) => void;
}) {
  return (
    <div>
      {items.map((item) => (
        <FaqItem
          key={item.id}
          item={item}
          open={openId === item.id}
          onToggle={() => onToggle(item.id)}
        />
      ))}
    </div>
  );
}
