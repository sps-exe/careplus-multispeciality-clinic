import assert from "node:assert/strict";
import test from "node:test";
import { clinic, doctors } from "../src/lib/clinic-data.ts";
import { checkRequest, freeTimes, isIn, kanpurClock, mobileNumber, nextDate, openText, tokenAt, visitsText, whenText } from "../src/lib/queue.ts";

const [mehta, , rastogi, siddiqui] = doctors;
const monday = (hour, minute = 0) => ({ day: 1, minute: hour * 60 + minute, date: "2026-12-28" });

test("the clock shows Kanpur time, also when the day differs from world time", () => {
  assert.deepEqual(kanpurClock(Date.UTC(2026, 11, 27, 20, 0)), { day: 1, minute: 90, date: "2026-12-28" });
});

test("the token follows from the time", () => {
  assert.equal(tokenAt(mehta, 9 * 60), 1);
  assert.equal(tokenAt(mehta, 9 * 60 + 9), 1);
  assert.equal(tokenAt(mehta, 13 * 60 + 25), 27);
  assert.ok(!isIn(mehta, monday(14)));
  assert.equal(whenText(mehta, monday(14)), "Back Tuesday");
  assert.equal(whenText(rastogi, monday(9)), "From 10:00 AM");
});

test("the division in the steps matches the number of finished visits", () => {
  assert.deepEqual([visitsText(265, 10), visitsText(205, 15), visitsText(279, 20), visitsText(260, 10)], ["26.5", "13.66", "13.95", "26"]);
  for (const doctor of doctors) {
    for (let minute = doctor.start; minute < doctor.end; minute++) {
      assert.equal(Math.floor(visitsText(minute - doctor.start, doctor.minutes)), tokenAt(doctor, minute) - 1);
    }
  }
});

test("open and closed texts", () => {
  assert.equal(openText(monday(9)).text, "Open now, until 8:00 PM");
  assert.equal(openText(monday(8, 59)).text, "Closed now, opens today at 9:00 AM");
  assert.equal(openText({ ...monday(20), day: 6 }).text, "Closed now, opens Monday at 9:00 AM");
});

test("somebody is always in while the clinic is open, and no room is used twice", () => {
  for (const day of clinic.days) {
    for (let minute = clinic.open; minute < clinic.close; minute += 5) {
      const rooms = doctors.filter((doctor) => isIn(doctor, { day, minute })).map((doctor) => doctor.room);
      assert.ok(rooms.length, `${day} ${minute}`);
      assert.equal(new Set(rooms).size, rooms.length);
    }
  }
});

test("times that have started today cannot be chosen", () => {
  assert.equal(freeTimes(mehta, "2026-12-28", monday(13, 40))[0], 13 * 60 + 50);
  assert.deepEqual(freeTimes(mehta, "2026-12-28", monday(13, 50)), []);
  assert.deepEqual(freeTimes(mehta, "2026-12-27", monday(9)), []);
  assert.equal(nextDate(mehta, monday(13, 50)), "2026-12-29");
  assert.equal(nextDate(siddiqui, monday(9)), "2026-12-29");
});

test("phone numbers", () => {
  for (const good of ["98765 43210", "+91 98765-43210", "09876543210"]) assert.equal(mobileNumber(good), "9876543210", good);
  for (const bad of ["----------", "12345 67890", "98765", "", "98765abc43210", "+1 98765 43210"]) assert.equal(mobileNumber(bad), null, bad);
});

test("the year end, 29 February and dates too far away", () => {
  const newYear = kanpurClock(Date.UTC(2026, 11, 31, 18, 30));
  assert.deepEqual(newYear, { day: 5, minute: 0, date: "2027-01-01" });
  assert.equal(kanpurClock(Date.UTC(2026, 11, 31, 18, 29)).date, "2026-12-31");
  assert.equal(nextDate(mehta, { day: 1, minute: 20 * 60, date: "2028-02-28" }), "2028-02-29");
  const far = (date) => checkRequest({ doctor: "mehta", date, time: "540", name: "Riya", phone: "9876543210" }, monday(9)).date;
  for (const date of ["2027-12-29", "2126-12-28", "20261-12-28"]) assert.match(far(date), /within the next year/, date);
  assert.equal(far("2027-12-28"), undefined);
});

test("a request is checked", () => {
  const good = { doctor: "mehta", date: "2026-12-29", time: "540", name: "Riya", phone: "9876543210" };
  assert.deepEqual(checkRequest(good, monday(9)), {});
  assert.match(checkRequest({ ...good, date: "2027-01-03" }, monday(9)).date, /not in on Sundays.*Monday 28 December/);
  assert.match(checkRequest({ ...good, date: "2026-12-27" }, monday(9)).date, /passed/);
  assert.match(checkRequest({ ...good, date: "2026-12-28", time: "540" }, monday(9)).time, /Choose/);
  assert.deepEqual(Object.keys(checkRequest({ ...good, name: " ", phone: "-" }, monday(9))), ["name", "phone"]);
});
