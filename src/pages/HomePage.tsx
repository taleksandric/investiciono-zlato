import { FrequentlyAskedQuestions } from "../components/home/FrequentlyAskedQuestions";
import { StoreLocator } from "../components/home/StoreLocator";
import { InvestmentJournal } from "../components/home/InvestmentJournal";
import { PrivateClientService } from "../components/home/PrivateClientService";
import { GoldThroughTheAges } from "../components/home/GoldThroughTheAges";
import { Manufacturers } from "../components/home/Manufacturers";
import { WhyInvestInGold } from "../components/home/WhyInvestInGold";
import { InvestmentBuilder } from "../components/home/InvestmentBuilder";
import { CinematicHeroSlider } from "../components/home/CinematicHeroSlider";
import { ExploreCollections } from "../components/home/ExploreCollections";
import { TrustHeritage } from "../components/home/TrustHeritage";
import { slides } from "../data/slides";
import { Bestsellers } from "../components/home/Bestsellers";
import type { CommerceProps } from "./CategoryPage";
import type { useInvestmentPlan } from "../hooks/useInvestmentPlan";
import type { Product } from "../data/products";
export default function HomePage({
  obstructed,
  plan,
  builderQuick,
  addCombination,
  onCustomize,
  onConsultation,
  saved,
  compared,
  onSave,
  onCompare,
  onQuick,
  onAdd,
  onComparison,
}: CommerceProps & {
  obstructed: boolean;
  plan: ReturnType<typeof useInvestmentPlan>;
  builderQuick: (p: Product) => void;
  addCombination: () => void;
  onCustomize: () => void;
  onConsultation: () => void;
}) {
  return (
    <>
      <CinematicHeroSlider slides={slides} obstructed={obstructed} />
      <ExploreCollections />
      <TrustHeritage />
      <Bestsellers
        saved={saved}
        compared={compared}
        onSave={onSave}
        onCompare={onCompare}
        onQuick={onQuick}
        onAdd={onAdd}
        onComparison={onComparison}
      />
      <InvestmentBuilder
        plan={plan}
        onQuick={builderQuick}
        onCustomize={onCustomize}
        onAdd={addCombination}
      />
      <WhyInvestInGold />
      <Manufacturers />
      <GoldThroughTheAges />
      <PrivateClientService onConsultation={onConsultation} />
      <InvestmentJournal />
      <StoreLocator />
      <FrequentlyAskedQuestions />
    </>
  );
}
