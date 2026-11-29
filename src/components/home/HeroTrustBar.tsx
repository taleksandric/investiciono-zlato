import { ShieldCheck, MapPin, Gem } from "lucide-react";
import { url } from "../../data/navigation";
export function HeroTrustBar() {
  return (
    <div className="relative z-10 mx-6 grid gap-4 border-t border-sand/25 py-6 text-sand md:mx-12 md:grid-cols-3 md:gap-8 md:py-7 xl:mx-20">
      <div className="flex items-center gap-3 text-sm md:text-base">
        <ShieldCheck
          className="h-5 w-5 shrink-0 text-gold"
          strokeWidth={1.25}
        />
        <span>Proizvodi renomiranih LBMA rafinerija</span>
      </div>
      <div className="flex items-center gap-3 text-sm md:justify-center md:border-x md:border-sand/25 md:text-base">
        <Gem className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.25} />
        <span>Zlato i srebro vrhunskog kvaliteta</span>
      </div>
      <a
        className="flex items-center gap-3 text-sm hover:text-ivory md:justify-end md:text-base"
        href={url("/contact")}
      >
        <MapPin className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.25} />
        <span>Beograd · Novi Sad · Niš</span>
      </a>
    </div>
  );
}
