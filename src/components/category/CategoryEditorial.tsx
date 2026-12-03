/** Split only at existing headings; keep each original HTML fragment verbatim. */
export function editorialSections(html: string) {
  return html.split(/(?=<h2\b)/).filter(Boolean);
}

export function CategoryEditorial({ html }: { html: string }) {
  const sections = editorialSections(html);
  return (
    <section
      aria-label="O zlatnim pločicama"
      className="mx-auto max-w-[1600px] py-10 md:py-16"
    >
      <div className="grid items-center gap-7 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div
          className="text-base leading-[1.75] text-espresso/85 md:text-[17px] [&_h2]:mb-5 [&_h2]:font-editorial [&_h2]:text-[34px] [&_h2]:leading-[1.08] [&_h2]:text-espresso md:[&_h2]:text-[46px] [&_p]:mb-5 [&_a]:underline [&_a]:decoration-gold"
          dangerouslySetInnerHTML={{ __html: sections[0] }}
        />
        <picture className="block overflow-hidden">
          <source
            media="(max-width: 767px)"
            srcSet="/images/editorial/why-invest-in-gold/hands-mobile.webp"
          />
          <img
            src="/images/editorial/why-invest-in-gold/hands-desktop.webp"
            alt="Urednička ilustracija zlata u rukama"
            loading="lazy"
            width="1000"
            height="1100"
            className="h-[300px] w-full object-cover md:h-[460px] lg:h-[550px]"
          />
        </picture>
      </div>
      <div className="mt-10 grid gap-x-14 gap-y-10 lg:mt-14 lg:grid-cols-2">
        {sections.slice(1).map((section, index) => (
          <div
            key={index}
            className="border-t border-gold/25 pt-7 text-base leading-[1.75] text-espresso/85 md:text-[17px] [&_h2]:mb-5 [&_h2]:font-editorial [&_h2]:text-[30px] [&_h2]:leading-[1.12] [&_h2]:text-espresso md:[&_h2]:text-[36px] [&_p]:mb-4 [&_a]:underline [&_a]:decoration-gold [&_a]:underline-offset-4 [&_ul]:space-y-4 [&_li]:border-l [&_li]:border-gold/30 [&_li]:pl-4"
            dangerouslySetInnerHTML={{ __html: section }}
          />
        ))}
      </div>
    </section>
  );
}
