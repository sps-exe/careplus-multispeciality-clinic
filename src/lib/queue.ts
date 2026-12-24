import { clinic, doctors, type Doctor } from "./clinic-data.ts";

export type Clock = { day: number; minute: number; date: string };

export const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** India has one time zone and no summer time, so Kanpur is always UTC + 5:30. */
export function kanpurClock(at = Date.now()): Clock {
  const there = new Date(at + 330 * 60_000);
  return {
    day: there.getUTCDay(),
    minute: there.getUTCHours() * 60 + there.getUTCMinutes(),
    date: there.toISOString().slice(0, 10)
  };
}

export function timeText(minute: number) {
  const hour = Math.floor(minute / 60);
  return `${hour % 12 || 12}:${String(minute % 60).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}

export const dayOf = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();

export const dateText = (date: string) =>
  `${dayNames[dayOf(date)]} ${new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" })}`;

const addDays = (date: string, days: number) =>
  new Date(Date.parse(`${date}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

export const isIn = (doctor: Doctor, clock: Clock) =>
  doctor.days.includes(clock.day) && clock.minute >= doctor.start && clock.minute < doctor.end;

/** Visits have a fixed planned length, so the time alone tells whose turn it is. */
export const tokenAt = (doctor: Doctor, minute: number) => Math.floor((minute - doctor.start) / doctor.minutes) + 1;

/** The division as it is shown in the steps. Two decimals, cut and not rounded, so 13.99 never reads as 14. */
export const visitsText = (passed: number, minutes: number) => String(Math.floor((passed * 100) / minutes) / 100);

export function openText(clock: Clock) {
  const openToday = clinic.days.includes(clock.day);
  if (openToday && clock.minute >= clinic.open && clock.minute < clinic.close) {
    return { open: true, text: `Open now, until ${timeText(clinic.close)}` };
  }
  if (openToday && clock.minute < clinic.open) return { open: false, text: `Closed now, opens today at ${timeText(clinic.open)}` };
  let next = (clock.day + 1) % 7;
  while (!clinic.days.includes(next)) next = (next + 1) % 7;
  return { open: false, text: `Closed now, opens ${dayNames[next]} at ${timeText(clinic.open)}` };
}

/** The same day next year. Dates are YYYY-MM-DD, so they compare as text. */
export const lastDate = (now: Clock) => Number(now.date.slice(0, 4)) + 1 + now.date.slice(4);

/** Times that can still be asked for. Today, the ones that have started are left out. */
export function freeTimes(doctor: Doctor, date: string, now: Clock) {
  if (!date || date < now.date || date.length > 10 || date > lastDate(now) || !doctor.days.includes(dayOf(date))) return [];
  const times: number[] = [];
  for (let minute = doctor.start; minute < doctor.end; minute += doctor.minutes) {
    if (date > now.date || minute > now.minute) times.push(minute);
  }
  return times;
}

export function nextDate(doctor: Doctor, now: Clock) {
  let date = now.date;
  while (!freeTimes(doctor, date, now).length) date = addDays(date, 1);
  return date;
}

/** "in now", "from 4:00 PM" or "back Thursday" */
export function whenText(doctor: Doctor, clock: Clock) {
  if (isIn(doctor, clock)) return "In now";
  if (doctor.days.includes(clock.day) && clock.minute < doctor.start) return `From ${timeText(doctor.start)}`;
  let next = (clock.day + 1) % 7;
  while (!doctor.days.includes(next)) next = (next + 1) % 7;
  return `Back ${dayNames[next]}`;
}

/** An Indian mobile number: ten digits starting with 6 to 9, with or without +91 or 0 in front. */
export function mobileNumber(text: string) {
  if (!/^\+?[\d\s-]+$/.test(text.trim())) return null;
  const digits = text.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export type VisitRequest = { doctor: string; date: string; time: string; name: string; phone: string };

export function checkRequest(request: VisitRequest, now: Clock) {
  const errors: Partial<Record<keyof VisitRequest, string>> = {};
  const doctor = doctors.find((one) => one.id === request.doctor);
  if (!doctor) errors.doctor = "Choose a doctor.";
  if (!request.date) errors.date = "Choose a day.";
  else if (request.date < now.date) errors.date = "This day has passed.";
  else if (request.date.length > 10 || request.date > lastDate(now)) errors.date = "Choose a day within the next year.";
  else if (doctor && !doctor.days.includes(dayOf(request.date))) {
    errors.date = `${doctor.name} is not in on ${dayNames[dayOf(request.date)]}s. Next free day: ${dateText(nextDate(doctor, now))}.`;
  } else if (doctor && !freeTimes(doctor, request.date, now).length) {
    errors.date = `${doctor.name} has no time left today. Next free day: ${dateText(nextDate(doctor, now))}.`;
  } else if (!request.time || (doctor && !freeTimes(doctor, request.date, now).includes(Number(request.time)))) {
    errors.time = "Choose a time.";
  }
  if (!request.name.trim()) errors.name = "Write the patient's name.";
  if (!mobileNumber(request.phone)) errors.phone = "Write a mobile number with 10 digits. Indian numbers start with 6, 7, 8 or 9.";
  return errors;
}
