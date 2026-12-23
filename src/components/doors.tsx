"use client";

import Link from "next/link";
import { Portrait } from "./portrait";
import { doctors } from "@/lib/clinic-data";
import { dayNames, isIn, timeText, tokenAt, whenText, type Clock } from "@/lib/queue";
import { useNow } from "@/lib/use-now";

const hours = (start: number, end: number) => `${timeText(start).replace(":00", "")} to ${timeText(end).replace(":00", "")}`;

export function Doors({ clock, details }: { clock?: Clock | null; details?: boolean }) {
  const now = useNow();
  const time = clock ?? now;
  return (
    <ul className="doors">
      {doctors.map((doctor) => {
        const inNow = !!time && isIn(doctor, time);
        return (
          <li key={doctor.id} className="door" data-in={inNow}>
            <div className="door-window">
              <Portrait look={doctor.look} className="w-full" />
            </div>
            <p className="door-lamp">
              <span aria-hidden="true" />
              {!time ? "Checking the time" : inNow ? `In now, token ${tokenAt(doctor, time.minute)}` : whenText(doctor, time)}
            </p>
            <div className="door-plate">
              <h3>{doctor.name}</h3>
              <p>{doctor.work}</p>
            </div>
            <div className="door-foot">
              {details && <p className="mb-3">{doctor.about}</p>}
              <p>
                Room {doctor.room}, {hours(doctor.start, doctor.end)}
              </p>
              <p>
                One visit: {doctor.minutes} minutes, ₹{doctor.fee}
              </p>
              <Link href={`/appointments?doctor=${doctor.id}`} className="button button-light mt-auto" aria-label={`Take a token for ${doctor.name}`}>
                Take a token
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function Timetable({ clock }: { clock?: Clock | null }) {
  const now = useNow();
  const today = (clock ?? now)?.day;
  return (
    <table className="timetable">
      <caption className="sr-only">Which doctor is in on which day</caption>
      <thead>
        <tr>
          <th scope="col">Doctor</th>
          {[1, 2, 3, 4, 5, 6].map((day) => (
            <th key={day} scope="col" data-today={day === today}>
              <abbr title={dayNames[day]}>{dayNames[day].slice(0, 3)}</abbr>
              {day === today && <span className="sr-only"> (today)</span>}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {doctors.map((doctor) => (
          <tr key={doctor.id}>
            <th scope="row">
              {doctor.name}
              <span>{hours(doctor.start, doctor.end)}</span>
            </th>
            {[1, 2, 3, 4, 5, 6].map((day) => (
              <td key={day} data-today={day === today}>
                {doctor.days.includes(day) ? <i className="tick"><span className="sr-only">In</span></i> : <span className="sr-only">Not in</span>}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
