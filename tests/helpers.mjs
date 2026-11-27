import { wallMs } from "@/lib/availability";

/** ISO instant whose Casablanca wall-clock time is `${dateKey} ${time}` (whatever the offset). */
export function casablancaIso(dateKey, time) {
  const target = Date.parse(`${dateKey}T${time}:00Z`);
  for (let offsetMin = -180; offsetMin <= 180; offsetMin += 15) {
    const iso = new Date(target - offsetMin * 60000).toISOString();
    if (wallMs(iso) === target) return iso;
  }
  throw new Error("no offset found");
}

/** A working day (Monday to Friday) at least `minDays` ahead of today. */
export function futureWeekday(minDays = 14, weekday = 2) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + minDays);
  while (d.getUTCDay() !== weekday) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}
