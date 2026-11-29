import { useState } from "react";
import { Header } from "./components/layout/Header";
import { CinematicHeroSlider } from "./components/home/CinematicHeroSlider";
import { LiveGoldMarket } from "./components/home/LiveGoldMarket";
import { slides } from "./data/slides";
export function App() {
  const [obstructed, setObstructed] = useState(false);
  return (
    <>
      <Header onObstructed={setObstructed} />
      <main id="main">
        <CinematicHeroSlider slides={slides} obstructed={obstructed} />
        <LiveGoldMarket />
      </main>
      <footer className="flex flex-wrap justify-between gap-3 bg-ivory px-6 pb-6 text-xs text-espresso/60 md:px-12 xl:px-20">
        <span>© Zlatni Standard</span>
        <span>Interaktivni dizajn prototip · kupovina nije omogućena</span>
      </footer>
    </>
  );
}
