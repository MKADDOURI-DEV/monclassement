import test from "node:test";
import assert from "node:assert/strict";
import { freeSlotsOn, overlapsBusy, toWallRanges } from "@/lib/availability";
import { slotsForDate } from "@/lib/booking";
import { casablancaIso, futureWeekday } from "./helpers.mjs";

const day = futureWeekday(14, 2); // a Tuesday two weeks ahead
const farFuture = { key: "2000-01-01", minutes: 0 };
const busy = (...pairs) => toWallRanges(pairs.map(([s, e]) => ({ start: casablancaIso(day, s), end: casablancaIso(day, e) })));

test("a free working day offers every 30-minute slot from 09:00 to 16:30", () => {
  const slots = freeSlotsOn(day, [], farFuture);
  assert.equal(slots.length, 16);
  assert.equal(slots[0], "09:00");
  assert.equal(slots.at(-1), "16:30");
});

test("week-ends have no slot", () => {
  const saturday = futureWeekday(14, 6);
  const sunday = futureWeekday(14, 0);
  assert.deepEqual(slotsForDate(saturday), []);
  assert.deepEqual(freeSlotsOn(sunday, [], farFuture), []);
});

test("an event removes the slots it covers", () => {
  const slots = freeSlotsOn(day, busy(["10:00", "11:00"]), farFuture);
  assert.ok(!slots.includes("10:00") && !slots.includes("10:30"));
  assert.ok(slots.includes("09:30") && slots.includes("11:00"));
});

test("a partial overlap also removes the slot", () => {
  const ranges = busy(["10:15", "10:20"]);
  assert.equal(overlapsBusy(day, "10:00", ranges), true);
  assert.equal(overlapsBusy(day, "10:30", ranges), false);
  const ranges2 = busy(["13:50", "14:05"]);
  assert.equal(overlapsBusy(day, "13:30", ranges2), true);
  assert.equal(overlapsBusy(day, "14:00", ranges2), true);
});

test("events touching a slot edge do not block it", () => {
  const ranges = busy(["09:30", "10:00"]);
  assert.equal(overlapsBusy(day, "09:00", ranges), false);
  assert.equal(overlapsBusy(day, "10:00", ranges), false);
  assert.equal(overlapsBusy(day, "09:30", ranges), true);
});

test("an all-day event blocks the whole day", () => {
  const ranges = toWallRanges([{ start: casablancaIso(day, "00:00"), end: casablancaIso(futureWeekday(15, 3), "00:00") }]);
  assert.deepEqual(freeSlotsOn(day, ranges, farFuture), []);
});

test("past slots are excluded (Casablanca time)", () => {
  const now = { key: day, minutes: 12 * 60 + 10 }; // 12:10 on that day
  const slots = freeSlotsOn(day, [], now);
  assert.equal(slots[0], "12:30");
  assert.deepEqual(freeSlotsOn(day, [], { key: futureWeekday(30, 4), minutes: 0 }), []);
});
