import { Layers, Scale, Coins, Check } from "lucide-react";
import { preferences } from "../../data/investment";
import type { InvestmentPlan } from "../../hooks/useInvestmentPlan";
const icons = [Layers, Scale, Coins];
export function PurchasePreferenceSelector({
  plan: p,
}: {
  plan: InvestmentPlan;
}) {
  return (
    <fieldset className="mt-6">
      <legend className="mb-3 text-base">Šta vam je najvažnije?</legend>
      <div className="grid gap-2 sm:grid-cols-3">
        {preferences.map((o, i) => {
          const Icon = icons[i],
            selected = p.preference === o.id;
          return (
            <label
              key={o.id}
              className={`relative flex cursor-pointer items-center gap-4 border p-3 transition-colors duration-300 sm:min-h-40 sm:flex-col sm:items-start sm:gap-2 ${selected ? "border-gold bg-espresso" : "border-sand/30 hover:border-sand/70"}`}
            >
              <input
                type="radio"
                name="investment-preference"
                value={o.id}
                checked={selected}
                onChange={() => p.setPreference(o.id)}
                className="peer sr-only"
              />
              <Icon
                size={34}
                className={`shrink-0 text-sand transition-transform duration-300 ${selected ? "-translate-y-0.5" : "translate-y-0"}`}
              />
              <span className="peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-sand">
                <span className="block pr-3 text-base leading-snug">
                  {o.title}
                </span>
                <span className="mt-1 block text-sm leading-snug text-sand">
                  {o.description}
                </span>
              </span>
              <span
                className={`absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-sand text-vault transition-opacity duration-300 ${selected ? "opacity-100" : "opacity-0"}`}
              >
                <Check size={13} />
              </span>
            </label>
          );
        })}
      </div>
      {p.manual && (
        <p className="mt-3 text-sm text-sand">
          Ručni izbor je sačuvan. Za primenu prioriteta vratite automatski
          predlog.
        </p>
      )}
    </fieldset>
  );
}
