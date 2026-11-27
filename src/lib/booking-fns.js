import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { addDays, isPastSlot, nowInCasablanca, slotsForDate } from "@/lib/booking";
import { MAX_DAYS_AHEAD, freeSlotsOn, overlapsBusy, toWallRanges } from "@/lib/availability";
import { CalendarUnavailableError, getBusyIntervals } from "@/lib/google-calendar.server";
import { allowCurrentRequest } from "@/lib/rate-limit.server";

/**
 * Public, read-only availability functions. They only ever receive a date and
 * a time, never the visitor's details, and only ever return start times
 * ("09:00", …) and a status: nothing from the calendar events themselves.
 * Nothing is written anywhere: the request itself is sent by the visitor
 * through WhatsApp.
 */

const DateKey = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((key) => !Number.isNaN(Date.parse(`${key}T12:00:00Z`)) && new Date(`${key}T12:00:00Z`).toISOString().slice(0, 10) === key);

/** True when a date can be booked at all (not past, not too far ahead). */
function inBookableRange(date, now) {
  return date >= now.key && date <= addDays(now.key, MAX_DAYS_AHEAD);
}

/** Busy ranges for one date, or null when the calendar cannot be read. */
async function busyRangesOn(date) {
  try {
    return toWallRanges(await getBusyIntervals(date, date));
  } catch (error) {
    const reason = error instanceof CalendarUnavailableError ? error.reason : "unexpected";
    // Logged without any secret: only the failure category and HTTP status.
    console.warn(`[availability] Google Calendar unavailable (${reason}${error?.detail ? `, ${error.detail}` : ""})`);
    return null;
  }
}

/**
 * One day's free slots. A day with no working slot (week-end, past, too far
 * ahead) answers without calling Google. If Google Calendar cannot be read,
 * the answer is "unavailable" with no slot: a time is never shown as free
 * unless the calendar confirmed it.
 */
export const getDayAvailability = createServerFn({ method: "GET" })
  .validator(z.object({ date: DateKey }))
  .handler(async ({ data }) => {
    if (!allowCurrentRequest("availability")) return { status: "rate_limited", slots: [] };
    const now = nowInCasablanca();
    const candidates = inBookableRange(data.date, now) ? slotsForDate(data.date).filter((time) => !isPastSlot(data.date, time, now)) : [];
    if (candidates.length === 0) return { status: "ok", slots: [] };

    const busy = await busyRangesOn(data.date);
    if (!busy) return { status: "unavailable", slots: [] };
    return { status: "ok", slots: freeSlotsOn(data.date, busy, now) };
  });

/**
 * Re-checks one slot against Google Calendar just before the WhatsApp link is
 * shown. A free answer is not a reservation: another visitor can ask for the
 * same slot at the same time, and the team confirms every appointment.
 */
export const checkSlotAvailability = createServerFn({ method: "POST" })
  .validator(z.object({ date: DateKey, time: z.string().regex(/^\d{2}:\d{2}$/) }))
  .handler(async ({ data }) => {
    if (!allowCurrentRequest("availability")) return { ok: false, reason: "rate_limited" };
    const now = nowInCasablanca();
    if (!inBookableRange(data.date, now) || !slotsForDate(data.date).includes(data.time) || isPastSlot(data.date, data.time, now)) {
      return { ok: false, reason: "invalid_slot" };
    }
    const busy = await busyRangesOn(data.date);
    if (!busy) return { ok: false, reason: "unavailable" };
    if (overlapsBusy(data.date, data.time, busy)) return { ok: false, reason: "slot_taken" };
    return { ok: true };
  });
