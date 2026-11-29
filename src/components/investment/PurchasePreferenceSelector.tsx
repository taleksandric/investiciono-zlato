import { preferences } from "../../data/investment";
import type { InvestmentPlan } from "../../hooks/useInvestmentPlan";
export function PurchasePreferenceSelector({
  plan: p,
}: {
  plan: InvestmentPlan;
}) {
  return (
    <fieldset className="mt-7">
      <legend className="mb-3 text-sm">Šta vam je najvažnije?</legend>
      <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1 2xl:grid-cols-3">
        {preferences.map((o) => (
          <label
            key={o.id}
            className={`flex cursor-pointer items-start gap-3 border px-4 py-3 transition-colors ${p.preference === o.id ? "border-sand bg-sand/10" : "border-sand/25 hover:border-sand/60"}`}
          >
            <input
              type="radio"
              name="investment-preference"
              value={o.id}
              checked={p.preference === o.id}
              onChange={() => p.setPreference(o.id)}
              className="mt-1 accent-[#C9B69A]"
            />
            <span>
              <span className="block text-sm">{o.title}</span>
              <span className="mt-1 block text-xs leading-relaxed text-sand">
                {o.description}
              </span>
            </span>
          </label>
        ))}
      </div>
      {p.manual && (
        <p className="mt-3 text-xs text-sand">
          Ručni izbor je sačuvan. Za primenu prioriteta vratite automatski
          predlog.
        </p>
      )}
    </fieldset>
  );
}
