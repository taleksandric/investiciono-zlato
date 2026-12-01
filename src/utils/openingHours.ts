export type DayHours =
  | { intervals: readonly (readonly [number, number])[] }
  | "appointment"
  | "unknown";
export type WeekHours = readonly DayHours[];
/** Minutes since midnight. End <= start denotes an overnight interval. Sunday is 0. */
export function openingStatus(hours: WeekHours, now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Belgrade",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const value = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
    value("weekday"),
  );
  const minute = Number(value("hour")) * 60 + Number(value("minute"));
  const current = hours[day] ?? "unknown";
  const previous = hours[(day + 6) % 7] ?? "unknown";
  if (
    typeof previous !== "string" &&
    previous.intervals.some(([start, end]) => end <= start && minute < end)
  )
    return "open";
  if (typeof current === "string") return current;
  if (
    current.intervals.some(
      ([start, end]) => minute >= start && (end <= start || minute < end),
    )
  )
    return "open";
  // An unknown previous day may contain an overnight interval; do not invent its closing time.
  if (minute < 540 && previous === "unknown") return "unknown";
  return "closed";
}
