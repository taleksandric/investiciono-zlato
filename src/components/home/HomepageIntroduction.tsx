import { homepageSeo } from "../../data/homepageSeo";

// No animation or interaction gates this original SEO text.
// Migrate this semantic block to server-rendered Magento CMS/PHTML.
export function HomepageIntroduction() {
  return (
    <section
      aria-labelledby="homepage-seo-title"
      className="bg-ivory px-6 pt-12 text-espresso md:px-12 xl:px-20"
    >
      <div className="mx-auto max-w-[1800px]">
        <h1
          id="homepage-seo-title"
          className="max-w-[1100px] font-editorial text-[36px] leading-[1.12] md:text-[48px]"
        >
          {homepageSeo.heading}
        </h1>
        <p className="mt-4 max-w-[800px] text-base leading-relaxed text-espresso/75">
          {homepageSeo.introduction}
        </p>
      </div>
    </section>
  );
}
