import { useMemo, useState } from "react";
import { products, type Product } from "../data/products";
import { investmentRates } from "../data/investment";
import {
  budgetInRsd,
  eligibleProducts,
  parseBudget,
  recommend,
  summarize,
} from "../utils/investmentCalculator.mjs";
export function useInvestmentPlan() {
  const [input, setInput] = useState("1.000.000"),
    [currency, setCurrency] = useState("RSD"),
    [preference, setPreference] = useState("balanced"),
    [manual, setManual] = useState<Record<string, number> | null>(null),
    [error, setError] = useState("");
  const amount = parseBudget(input),
    budget =
      amount === null ? null : budgetInRsd(amount, currency, investmentRates);
  const suggested = useMemo(
    () => recommend(products, budget, preference),
    [budget, preference],
  );
  const selection: Record<string, number> = manual ?? suggested;
  const summary = summarize(products, selection, budget);
  const eligible: Product[] = eligibleProducts(products);
  const change = (id: string, n: number) => {
    const next = { ...selection, [id]: n };
    const check = summarize(products, next, budget);
    if (
      check.errors.length &&
      !(
        check.totalMinor < summary.totalMinor &&
        check.errors.every((e) => e.startsWith("Kombinacija prelazi"))
      )
    ) {
      setError(check.errors[0]);
      return;
    }
    setManual(next);
    setError("");
  };
  const restore = () => {
    setManual(null);
    setError("");
  };
  return {
    input,
    setInput,
    currency,
    setCurrency,
    preference,
    setPreference,
    manual,
    budget,
    amount,
    selection,
    summary,
    eligible,
    change,
    restore,
    error,
    setError,
  };
}
export type InvestmentPlan = ReturnType<typeof useInvestmentPlan>;
