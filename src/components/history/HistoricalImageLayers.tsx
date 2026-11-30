import { goldHistory } from "../../data/goldHistory";
export function HistoricalImageLayers() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] overflow-hidden lg:block"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 30%), linear-gradient(to bottom, black 75%, transparent)",
        maskComposite: "intersect",
      }}
    >
      {goldHistory.map((period, index) => (
        <img
          key={period.id}
          data-history-macro={index}
          data-src={period.desktopImage}
          alt=""
          width={1600}
          height={1067}
          className={`absolute inset-0 h-full w-full object-cover object-center ${index ? "invisible opacity-0" : ""}`}
        />
      ))}
    </div>
  );
}
