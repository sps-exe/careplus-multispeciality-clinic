"use client";

import { useEffect, useRef, useState } from "react";
import { doctors } from "@/lib/clinic-data";
import {
  checkRequest,
  dateText,
  dayNames,
  dayOf,
  freeTimes,
  kanpurClock,
  lastDate,
  mobileNumber,
  nextDate,
  timeText,
  tokenAt,
  type VisitRequest
} from "@/lib/queue";
import { useNow } from "@/lib/use-now";

const empty: VisitRequest = { doctor: "mehta", date: "", time: "", name: "", phone: "" };

export function TokenForm() {
  const now = useNow();
  const [request, setRequest] = useState(empty);
  const [errors, setErrors] = useState<ReturnType<typeof checkRequest>>({});
  const [printed, setPrinted] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const slip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The doors link here with ?doctor=...
    const asked = new URLSearchParams(location.search).get("doctor");
    const doctor = doctors.find((one) => one.id === asked) ?? doctors[0];
    setRequest((old) => ({ ...old, doctor: doctor.id, date: nextDate(doctor, kanpurClock()) }));
  }, []);

  useEffect(() => {
    if (!printed) return;
    slip.current?.focus({ preventScroll: true });
    slip.current?.scrollIntoView({
      block: "nearest",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  }, [printed]);

  const doctor = doctors.find((one) => one.id === request.doctor)!;
  const times = now ? freeTimes(doctor, request.date, now) : [];

  function change(part: Partial<VisitRequest>) {
    const next = { ...request, ...part };
    if (now && part.doctor) {
      const chosen = doctors.find((one) => one.id === part.doctor)!;
      if (!freeTimes(chosen, next.date, now).length) next.date = nextDate(chosen, now);
      next.time = "";
    }
    if (part.date !== undefined) next.time = "";
    setRequest(next);
    setPrinted(false);
    // A new doctor changes which days are wrong too. While a year is half typed (0002, 0020), say nothing.
    const dayChanged = part.date !== undefined || part.doctor !== undefined;
    const dayWrong = now && dayChanged && next.date >= "1000" ? checkRequest(next, now).date : undefined;
    setErrors((old) => ({ ...Object.fromEntries(Object.entries(old).filter(([key]) => !(key in part))), ...(dayChanged ? { date: dayWrong } : {}) }));
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const found = checkRequest(request, kanpurClock());
    setErrors(found);
    const first = (["doctor", "date", "time", "name", "phone"] as const).find((key) => found[key]);
    if (first) {
      setPrinted(false);
      form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus();
    } else setPrinted(true);
  }

  const problem = (name: keyof VisitRequest) => ({
    name,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined
  });
  const message = (name: keyof VisitRequest) =>
    errors[name] && (
      <span id={`${name}-error`} className="error">
        {errors[name]}
      </span>
    );

  const minute = Number(request.time);
  const token = tokenAt(doctor, minute);

  return (
    <div className="desk">
      {/* method="dialog" keeps the browser from putting patient details in the address if the script has not loaded */}
      <form ref={form} method="dialog" noValidate onSubmit={submit} className="desk-form">
        <label>
          Doctor
          <select {...problem("doctor")} value={request.doctor} onChange={(event) => change({ doctor: event.target.value })}>
            {doctors.map((one) => (
              <option key={one.id} value={one.id}>
                {one.work}: {one.name}
              </option>
            ))}
          </select>
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label>
            Day
            <input {...problem("date")} type="date" min={now?.date} max={now ? lastDate(now) : undefined} value={request.date} onChange={(event) => change({ date: event.target.value })} />
            {message("date")}
          </label>
          <label>
            Time
            <select {...problem("time")} value={request.time} onChange={(event) => change({ time: event.target.value })}>
              <option value="">{times.length ? "Choose a time" : "No times on this day"}</option>
              {times.map((time) => (
                <option key={time} value={time}>
                  {timeText(time)}
                </option>
              ))}
            </select>
            {message("time")}
          </label>
        </div>
        <label>
          {"Patient's name"}
          <input {...problem("name")} autoComplete="name" maxLength={80} value={request.name} onChange={(event) => change({ name: event.target.value })} />
          {message("name")}
        </label>
        <label>
          Mobile number
          <input {...problem("phone")} type="tel" autoComplete="tel" placeholder="98765 43210" value={request.phone} onChange={(event) => change({ phone: event.target.value })} />
          {message("phone")}
        </label>
        <button type="submit" className="button">
          Print my sample token
        </button>
        <p className="small">Nothing you type is sent or saved. No visit is booked, because the clinic is made up.</p>
      </form>

      <div className="printer">
        <div className="printer-slot" aria-hidden="true" />
        <div ref={slip} tabIndex={-1} role="status" className="outline-none">
          {printed && times.includes(minute) ? (
            <>
              <div className="slip" key={`${request.doctor}${request.date}${request.time}`}>
                <p className="stamp">Sample</p>
                <p>CarePlus, room {doctor.room}</p>
                <p className="slip-number">{token}</p>
                <p className="slip-who">{doctor.name}</p>
                <p>
                  {dateText(request.date)}, {timeText(minute)}
                </p>
                <p className="slip-name">For {request.name.trim()}</p>
              </div>
              <h3 className="mt-6">How we got number {token}</h3>
              <ol className="steps">
                <li>
                  {dayNames[dayOf(request.date)]} is one of {doctor.name}
                  {"'s"} days, and {timeText(minute)} has not passed.
                </li>
                <li>
                  {minute === doctor.start
                    ? `${timeText(minute)} is when the doctor starts, so nobody is in front.`
                    : `${timeText(minute)} is ${minute - doctor.start} minutes after the doctor starts. At ${doctor.minutes} minutes a visit, that is ${token - 1} ${token === 2 ? "person" : "people"} in front.`}
                </li>
                <li>The next number is {token}. It lights up on the board at {timeText(minute)}.</li>
                <li>The phone number {mobileNumber(request.phone)} has ten digits and starts like an Indian mobile.</li>
              </ol>
            </>
          ) : (
            <div className="printer-wait">
              <p>Your token comes out here.</p>
              <p>The number is worked out from the time you choose. We show the sum with it.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
