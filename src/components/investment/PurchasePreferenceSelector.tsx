import { preferences } from "../../data/investment";
import type { InvestmentPlan } from "../../hooks/useInvestmentPlan";
export function PurchasePreferenceSelector({
  plan: p,
}: {
  plan: InvestmentPlan;
}) {
  return (
    <fieldset className="mt-4">
      <legend className="mb-3 text-sm">Šta vam je najvažnije?</legend>
      <div className="grid grid-cols-3 gap-2">
        {preferences.map((o) => (
          <label
            key={o.id}
            className={`relative flex min-h-16 cursor-pointer items-center border px-3 py-2 transition-colors ${p.preference === o.id ? "border-sand bg-sand/10" : "border-sand/25 hover:border-sand/60"}`}
          >
            <input
              type="radio"
              name="investment-preference"
              value={o.id}
              checked={p.preference === o.id}
              onChange={() => p.setPreference(o.id)}
              className="peer sr-only"
            />
            <span className="peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-sand">
              <span className="block text-xs leading-snug">{o.title}</span>
            </span>
          </label>
        ))}
      </div>
      <p className="mt-2 min-h-9 text-xs leading-relaxed text-sand">
        {preferences.find((o) => o.id === p.preference)?.description}
      </p>
      {p.manual && (
        <p className="mt-3 text-xs text-sand">
          Ručni izbor je sačuvan. Za primenu prioriteta vratite automatski
          predlog.
        </p>
      )}
    </fieldset>
  );
}
