/**
 * Pure availability rules: which working slots of a day are still free once the
 * busy ranges read from Google Calendar are taken into account.
 *
 * Slot times and busy ranges are compared as Casablanca wall-clock timestamps
 * (never converted by hand), so the comparison stays exact whatever the UTC
 * offset does (summer time, Ramadan). No secret and no network access here:
 * this module is safe to unit-test and to import anywhere.
 */
import { config } from "@/content/config";
import { isPastSlot, nowInCasablanca, slotsForDate } from "@/lib/booking";

const TZ = config.booking.timezone;

/** Casablanca wall-clock parts of an instant. */
function wallParts(iso) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  })
    .formatToParts(new Date(iso))
    .reduce((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});
}

/** An instant, read as a Casablanca wall-clock timestamp (ms). */
export function wallMs(iso) {
  const p = wallParts(iso);
  return Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day), Number(p.hour) % 24, Number(p.minute), Number(p.second));
}

/** Wall-clock timestamp of a slot start ("YYYY-MM-DD", "HH:MM"). */
export const slotWallMs = (dateKey, time) => Date.parse(`${dateKey}T${time}:00Z`);

/** Google busy intervals ([{ start, end }] in ISO) as wall-clock [start, end] pairs. */
export const toWallRanges = (busy) => busy.map((interval) => [wallMs(interval.start), wallMs(interval.end)]);

/** True when a slot overlaps any busy range, even partially. */
export function overlapsBusy(dateKey, time, busy) {
  const start = slotWallMs(dateKey, time);
  const end = start + config.booking.slotDurationMinutes * 60000;
  return busy.some(([busyStart, busyEnd]) => start < busyEnd && end > busyStart);
}

/**
 * Free starting times on one date: real working slots, still ahead in
 * Casablanca, and not overlapping anything busy in the calendar.
 */
export function freeSlotsOn(dateKey, busy, now = nowInCasablanca()) {
  return slotsForDate(dateKey).filter((time) => !isPastSlot(dateKey, time, now) && !overlapsBusy(dateKey, time, busy));
}

/** Furthest date the calendar can be queried for, in days from today. */
export const MAX_DAYS_AHEAD = 366;
