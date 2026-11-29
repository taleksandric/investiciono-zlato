import { useState } from "react";
import { Header } from "./components/layout/Header";
import { CinematicHeroSlider } from "./components/home/CinematicHeroSlider";
import { slides } from "./data/slides";
export function App() {
  const [obstructed, setObstructed] = useState(false);
  return (
    <>
      <Header onObstructed={setObstructed} />
      <main id="main">
        <CinematicHeroSlider slides={slides} obstructed={obstructed} />
        <section
          className="bg-ivory bg-linear-to-b from-sand/35 to-ivory px-6 py-14 text-espresso md:px-12 md:py-20 xl:px-20"
          aria-label="Uvod u sledeću sekciju"
        >
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-2xl font-editorial text-4xl leading-tight md:text-5xl">
              Plemeniti metali.
              <br />
              <span className="text-gold">Lični izbor.</span>
            </h2>
            <p className="max-w-xs text-base leading-relaxed text-espresso/70">
              Vrednost koju možete da držite u rukama.
            </p>
          </div>
        </section>
      </main>
      <footer className="flex flex-wrap justify-between gap-3 bg-ivory px-6 pb-6 text-xs text-espresso/60 md:px-12 xl:px-20">
        <span>© Zlatni Standard</span>
        <span>Interaktivni dizajn prototip · kupovina nije omogućena</span>
      </footer>
    </>
  );
}
