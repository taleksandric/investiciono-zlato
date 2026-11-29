import { useId, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { demonstrationHistory, DEMO_LABEL } from "../../data/goldMarketDemo";
import { animateChartEntrance } from "../../animations/goldMarket";
import {
  goldPeriods,
  formatGoldPrice,
  formatMarketDate,
  type GoldPeriod,
} from "../../data/goldMarketData";
import {
  chartGeometry,
  nearestChartIndex,
  percentageChange,
} from "../../utils/goldChart.mjs";
import { useMediaQuery } from "../../hooks/useMediaQuery";
export function GoldPriceChart({
  currency = "EUR",
  data = {},
}: {
  currency?: "EUR" | "RSD";
  data?: Partial<
    Record<GoldPeriod, import("../../data/goldMarketData").GoldPoint[]>
  >;
}) {
  const [mode, setMode] = useState<"demo" | "real">("demo");
  const chartData = mode === "demo" ? demonstrationHistory : data;
  const available = goldPeriods.filter((p) => (chartData[p]?.length ?? 0) > 1);
  return (
    <div>
      <div
        role="group"
        aria-label="Režim grafikona"
        className="mb-5 flex flex-wrap gap-x-6 gap-y-1 text-xs"
      >
        <button
          aria-pressed={mode === "demo"}
          onClick={() => setMode("demo")}
          className={`min-h-11 border-b ${mode === "demo" ? "border-gold text-espresso" : "border-transparent text-espresso/60"}`}
        >
          Ilustrativni prikaz
        </button>
        <button
          aria-pressed={mode === "real"}
          onClick={() => setMode("real")}
          className={`min-h-11 border-b ${mode === "real" ? "border-gold text-espresso" : "border-transparent text-espresso/60"}`}
        >
          Stvarna istorija
        </button>
      </div>
      {mode === "demo" && (
        <p className="mb-5 border-l-2 border-gold pl-3 text-xs leading-relaxed text-espresso/80">
          {DEMO_LABEL}
          <span className="mt-1 block text-espresso/60">
            Nezavisan primer dizajna. Indeks bez valute; nije povezan sa
            trenutnom cenom zlata.
          </span>
        </p>
      )}
      {available.length ? (
        <GoldChartRenderer
          key={mode + (mode === "real" ? currency : "")}
          data={chartData}
          currency={currency}
          available={available}
          demonstration={mode === "demo"}
        />
      ) : (
        <div
          role="status"
          className="flex min-h-[440px] flex-col justify-center border-y border-espresso/15 py-12"
        >
          <p className="mb-5 text-[11px] tracking-[.2em] text-gold">
            {currency} / GRAM · STVARNA ISTORIJA
          </p>
          <h3 className="max-w-md font-editorial text-4xl leading-tight">
            Istorija cene trenutno nije dostupna.
          </h3>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-espresso/65">
            Potrebno je povezati proverenu istoriju cena
            {currency === "RSD" ? " i odgovarajuće istorijske kurseve NBS" : ""}
            . Promena za period i 24 časa nisu dostupne.
          </p>
        </div>
      )}
    </div>
  );
}
// Reusable custom renderer for authorized server-supplied historical points.
function GoldChartRenderer({
  data,
  currency,
  available,
  demonstration,
}: {
  available: GoldPeriod[];
  demonstration: boolean;
  data: Partial<
    Record<GoldPeriod, import("../../data/goldMarketData").GoldPoint[]>
  >;
  currency: "EUR" | "RSD";
}) {
  const [period, setPeriod] = useState<GoldPeriod>(
      available.includes("1M") ? "1M" : available[0],
    ),
    [active, setActive] = useState<number | null>(null),
    [width, setWidth] = useState(760);
  const root = useRef<HTMLDivElement>(null),
    svg = useRef<SVGSVGElement>(null),
    line = useRef<SVGPathElement>(null),
    area = useRef<SVGPathElement>(null),
    axes = useRef<SVGGElement>(null);
  const previousPaths = useRef<{ line: string; area: string } | null>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)"),
    gradient = useId().replace(/:/g, "");
  const unit = demonstration ? "indeks" : `${currency}/g`;
  const points = data[period]!,
    height = width < 500 ? 310 : 390,
    g = chartGeometry(points, width, height);
  const point = active === null ? null : points[active];
  const change = percentageChange(points.at(-1)!.price, points[0].price);
  useLayoutEffect(() => {
    if (root.current) return animateChartEntrance(root.current, reduced);
  }, [reduced]);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.max(280, entry.contentRect.width)),
    );
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);
  useLayoutEffect(() => {
    const duration = reduced ? 0 : 0.4;
    const tweens = [
      gsap.fromTo(
        line.current,
        { attr: { d: previousPaths.current?.line ?? g.line } },
        { attr: { d: g.line }, duration, ease: "power2.inOut" },
      ),
      gsap.fromTo(
        area.current,
        { attr: { d: previousPaths.current?.area ?? g.area } },
        { attr: { d: g.area }, duration, ease: "power2.inOut" },
      ),
    ];
    if (!reduced)
      tweens.push(
        gsap.fromTo(axes.current, { opacity: 0.45 }, { opacity: 1, duration }),
      );
    previousPaths.current = { line: g.line, area: g.area };
    return () => tweens.forEach((t) => t.kill());
  }, [g.line, g.area, period, reduced]);
  const select = (next: GoldPeriod) => {
    setPeriod(next);
    setActive(null);
  };
  const inspect = (clientX: number) => {
    if (svg.current)
      setActive(
        nearestChartIndex(
          clientX,
          svg.current.getBoundingClientRect(),
          width,
          g.left,
          g.right,
          points,
        ),
      );
  };
  const percent = (v: number) =>
    `${v > 0 ? "+" : ""}${v.toLocaleString("sr-Latn-RS", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
  const xTicks = Array.from({ length: width < 500 ? 4 : 6 }, (_, i) =>
    Math.round((i / (width < 500 ? 3 : 5)) * (points.length - 1)),
  );
  return (
    <div ref={root} className="min-w-0">
      <div className="flex flex-col gap-4 border-b border-espresso/15 pb-4 xl:flex-row xl:items-center xl:justify-between">
        <h3 className="text-lg font-medium">Kretanje cene zlata</h3>
        <div
          role="group"
          aria-label="Period grafikona"
          className="grid grid-cols-6 gap-1"
        >
          {goldPeriods.map((p) => (
            <button
              key={p}
              disabled={!available.includes(p)}
              aria-pressed={period === p}
              onClick={() => select(p)}
              className={`min-h-11 min-w-11 px-2 text-sm transition-colors sm:px-4 ${period === p ? "bg-espresso text-ivory" : "text-espresso/75 hover:bg-sand/25"}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-espresso/65">
        <span>
          {demonstration
            ? "Ilustrativni indeks · bez valute"
            : `${currency} po gramu`}
        </span>
        <span aria-live="polite">
          {demonstration ? "Primer promene" : "Period"} {period}:{" "}
          <span className={change >= 0 ? "text-[#46785C]" : "text-[#9A5145]"}>
            {percent(change)}
          </span>
        </span>
      </div>
      <div className="relative mt-3">
        <svg
          ref={svg}
          viewBox={`0 0 ${width} ${height}`}
          width={width}
          height={height}
          role="group"
          aria-label={`${demonstration ? DEMO_LABEL : "Kretanje cene zlata"}, period ${period}. Strelicama levo i desno pregledajte podatke.`}
          tabIndex={0}
          className="block h-auto w-full touch-pan-y overflow-visible"
          onPointerMove={(e) => inspect(e.clientX)}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            inspect(e.clientX);
          }}
          onPointerLeave={() => setActive(null)}
          onFocus={(e) => {
            if (e.currentTarget.matches(":focus-visible"))
              setActive(points.length - 1);
          }}
          onBlur={() => setActive(null)}
          onKeyDown={(e) => {
            if (
              ["ArrowLeft", "ArrowRight", "Home", "End", "Escape"].includes(
                e.key,
              )
            ) {
              e.preventDefault();
              if (e.key === "Escape") setActive(null);
              else
                setActive((i) =>
                  e.key === "Home"
                    ? 0
                    : e.key === "End"
                      ? points.length - 1
                      : Math.max(
                          0,
                          Math.min(
                            points.length - 1,
                            (i ?? points.length - 1) +
                              (e.key === "ArrowLeft" ? -1 : 1),
                          ),
                        ),
                );
            }
          }}
        >
          <defs>
            <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#AD8A4D" stopOpacity=".17" />
              <stop offset="100%" stopColor="#AD8A4D" stopOpacity=".015" />
            </linearGradient>
          </defs>
          <g ref={axes} data-market-grid>
            {Array.from({ length: 5 }, (_, i) => {
              const value = g.low + ((g.high - g.low) * i) / 4,
                y = g.y(value);
              return (
                <g key={i}>
                  <line
                    x1={g.left}
                    x2={width - g.right}
                    y1={y}
                    y2={y}
                    stroke="#C9B69A"
                    strokeOpacity=".35"
                    strokeWidth=".7"
                  />
                  <text
                    x={g.left - 10}
                    y={y + 4}
                    textAnchor="end"
                    fill="#665A4E"
                    fontSize={width < 500 ? 10 : 12}
                  >
                    {Math.round(value).toLocaleString("sr-Latn-RS")}
                  </text>
                </g>
              );
            })}
            {xTicks.map((i, k) => (
              <g key={i}>
                <line
                  x1={g.x(i)}
                  x2={g.x(i)}
                  y1={g.top}
                  y2={height - g.bottom}
                  stroke="#C9B69A"
                  strokeOpacity=".2"
                  strokeWidth=".7"
                />
                <text
                  x={g.x(i)}
                  y={height - 12}
                  textAnchor={
                    k === 0
                      ? "start"
                      : k === xTicks.length - 1
                        ? "end"
                        : "middle"
                  }
                  fill="#665A4E"
                  fontSize={width < 500 ? 10 : 12}
                >
                  {formatMarketDate(points[i].timestamp, period)}
                </text>
              </g>
            ))}
          </g>
          <path
            ref={area}
            data-market-area
            d={g.area}
            fill={`url(#${gradient})`}
          />
          <path
            ref={line}
            data-market-line
            d={g.line}
            pathLength="1"
            fill="none"
            stroke="#AD8A4D"
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {point && active !== null && (
            <g pointerEvents="none">
              <line
                x1={g.x(active)}
                x2={g.x(active)}
                y1={g.top}
                y2={height - g.bottom}
                stroke="#AD8A4D"
                strokeDasharray="3 4"
                strokeOpacity=".7"
              />
              <circle
                cx={g.x(active)}
                cy={g.y(point.price)}
                r="5"
                fill="#F3EDE3"
                stroke="#AD8A4D"
                strokeWidth="1.5"
              />
              <circle
                cx={g.x(active)}
                cy={g.y(point.price)}
                r="2"
                fill="#AD8A4D"
              />
            </g>
          )}
        </svg>
        {point && active !== null && (
          <div
            role="status"
            className="pointer-events-none absolute z-10 w-[184px] bg-porcelain px-4 py-3 text-xs shadow-[0_5px_20px_#352a2312]"
            style={{
              left: Math.max(0, Math.min(width - 184, g.x(active) - 92)),
              top: Math.max(0, g.y(point.price) - 112),
            }}
          >
            <p className="text-espresso/65">
              {new Date(point.timestamp).toLocaleString("sr-Latn-RS", {
                timeZone: "UTC",
                day: "numeric",
                month: "short",
                year: "numeric",
                ...(period === "1D"
                  ? { hour: "2-digit", minute: "2-digit" }
                  : {}),
              })}
            </p>
            <p className="mt-2 font-medium tabular-nums">
              {formatGoldPrice(point.price)} {unit}
            </p>
            <p className="mt-2 text-espresso/65">
              {active > 0
                ? `${percent(percentageChange(point.price, points[active - 1].price))} od prethodne tačke`
                : "Početak izabranog perioda"}
            </p>
          </div>
        )}
      </div>
      <details className="mt-2 text-xs text-espresso/60">
        <summary className="w-fit cursor-pointer py-2 underline decoration-gold/50 underline-offset-4">
          Pregled podataka u tabeli
        </summary>
        <div className="mt-2 max-h-48 overflow-auto">
          <table className="w-full text-left tabular-nums">
            <caption className="sr-only">
              {demonstration ? DEMO_LABEL : "Cene zlata"} — period {period}
            </caption>
            <thead>
              <tr>
                <th className="py-2">Datum (UTC)</th>
                <th>
                  {demonstration ? "Ilustrativni indeks" : `Cena ${currency}/g`}
                </th>
              </tr>
            </thead>
            <tbody>
              {points.map((p) => (
                <tr key={p.timestamp}>
                  <td className="py-1">
                    {new Date(p.timestamp).toLocaleString("sr-Latn-RS", {
                      timeZone: "UTC",
                    })}
                  </td>
                  <td>{formatGoldPrice(p.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
