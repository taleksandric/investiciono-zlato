import { goldHistory } from "../../data/goldHistory";
export function HistoricalTimeline() {
  return (
    <nav
      aria-label="Zlato kroz istorijske periode"
      data-history-nav
      className="sticky top-[var(--history-header,110px)] z-20 bg-vault py-4 lg:py-6 group-data-[mode=mobile]/history:py-2"
    >
      <div
        data-history-nav-scroll
        className="overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="relative grid min-w-[740px] grid-cols-5 gap-3 pb-5 lg:min-w-0 group-data-[mode=mobile]/history:pb-3">
          <div
            aria-hidden="true"
            className="absolute bottom-[26px] group-data-[mode=mobile]/history:bottom-[18px] left-[10%] right-[10%] h-px bg-sand/30"
          >
            <div
              data-history-progress
              className="h-full origin-left scale-x-0 bg-gold"
            />
          </div>
          {goldHistory.map((period, index) => (
            <button
              key={period.id}
              type="button"
              data-history-target={index}
              aria-controls={`history-${period.id}`}
              aria-current={index === 0 ? "step" : undefined}
              className="group relative flex min-h-[62px] flex-col items-center justify-between gap-4 px-2 text-center text-[15px] leading-snug text-ivory/80 transition-colors aria-[current=step]:text-gold motion-reduce:transition-none lg:text-[16px] group-data-[mode=mobile]/history:min-h-[50px] group-data-[mode=mobile]/history:text-[14px] group-data-[mode=mobile]/history:gap-2"
            >
              <span className="max-w-[210px]">{period.label}</span>
              <span
                aria-hidden="true"
                className="relative z-10 block size-3 rounded-full bg-sand ring-4 ring-vault transition-all group-aria-[current=step]:scale-125 group-aria-[current=step]:bg-gold group-aria-[current=step]:ring-gold/25 motion-reduce:transition-none"
              />
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
