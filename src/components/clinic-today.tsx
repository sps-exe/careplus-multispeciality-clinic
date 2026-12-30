"use client";

import Link from "next/link";
import { useState } from "react";
import { Doors, Timetable } from "./doors";
import { Dots } from "./dots";
import { clinic, doctors } from "@/lib/clinic-data";
import { dayNames, isIn, openText, timeText, tokenAt, visitsText, whenText } from "@/lib/queue";
import { useNow } from "@/lib/use-now";

export function ClinicToday() {
  const now = useNow();
  const [moved, setMoved] = useState<{ day: number; minute: number } | null>(null);
  const [picked, setPicked] = useState<string | null>(null);

  const clock = now && { ...now, ...moved };
  const doctor =
    doctors.find((one) => one.id === picked) ?? (clock && doctors.find((one) => isIn(one, clock))) ?? doctors[0];
  const serving = clock && isIn(doctor, clock) ? tokenAt(doctor, clock.minute) : null;
  const status = now && openText(now); // the real time, also while the board shows a pretend one
  const showBusy = () => {
    setPicked(null);
    setMoved({ day: 1, minute: 13 * 60 + 25 });
  };
  const move = (change: Partial<{ day: number; minute: number }>) =>
    clock && setMoved({ day: clock.day, minute: clock.minute, ...change });

  return (
    <>
      <section className="wall">
        <div className="page hero">
          <div className="hero-words">
            <p className="status" data-open={status?.open ?? false}>
              <span aria-hidden="true" />
              {status ? status.text : "Open Monday to Saturday, 9 AM to 8 PM"}
            </p>
            <h1>Know your turn before you leave home.</h1>
            <p className="lead">
              With a paper token you sit and wait, because nobody can say when your number comes up. At CarePlus in
              Kanpur the board works it out from the clock. Take a token, then come when your number is near.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/appointments" className="button">
                Take a token
              </Link>
              <Link href="#doctors" className="button button-plain">
                See the doctors
              </Link>
            </div>
          </div>

          <div className="board" role="group" aria-label="Waiting room board">
            <div className="board-top">
              <p>
                Now serving <span lang="hi">अभी की बारी</span>
              </p>
              <p>{clock ? `${dayNames[clock.day].slice(0, 3)} ${timeText(clock.minute)}` : "--:--"}</p>
            </div>
            <Dots text={serving ? String(serving).padStart(2, "0") : "--"} className="board-number" />
            <p className="board-name">
              <span className="sr-only">{serving ? `Token ${serving}. ` : "Nobody is being seen. "}</span>
              {doctor.name}, room {doctor.room}
              <span>{!clock ? "Reading the clock" : serving ? doctor.work : `Not in at this time. ${whenText(doctor, clock)}`}</span>
            </p>
            {!moved && status && !status.open && (
              <button type="button" className="board-busy" onClick={showBusy}>
                Show me a busy Monday
              </button>
            )}
            <ul>
              {doctors.map((one) => (
                <li key={one.id}>
                  <button type="button" aria-pressed={one === doctor} onClick={() => setPicked(one.id)}>
                    <span>{one.name}</span>
                    {clock && isIn(one, clock) ? (
                      <span className="board-small">
                        <Dots text={String(tokenAt(one, clock.minute)).padStart(2, "0")} />
                        <span className="sr-only">token {tokenAt(one, clock.minute)}</span>
                      </span>
                    ) : (
                      <span>{clock ? whenText(one, clock) : ""}</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="page">
          <div className="working">
            <div>
              <h2>How the board knows the number</h2>
              {clock && serving ? (
                <ol className="steps">
                  <li>
                    {moved ? "You set the clock to" : "In Kanpur it is"} <b>{dayNames[clock.day]}, {timeText(clock.minute)}</b>.
                  </li>
                  <li>
                    {doctor.name} started at {timeText(doctor.start)}, <b>{clock.minute - doctor.start} minutes</b> ago.
                  </li>
                  <li>
                    One visit is planned for {doctor.minutes} minutes. {clock.minute - doctor.start} ÷ {doctor.minutes} ={" "}
                    {visitsText(clock.minute - doctor.start, doctor.minutes)}, so <b>{serving - 1} {serving === 2 ? "visit is" : "visits are"} finished</b>.
                  </li>
                  <li>
                    So token <b>{serving}</b> is with the doctor now.
                  </li>
                </ol>
              ) : (
                <ol className="steps">
                  <li>
                    {moved ? "You set the clock to" : "In Kanpur it is"}{" "}
                    <b>{clock ? `${dayNames[clock.day]}, ${timeText(clock.minute)}` : "being checked"}</b>.
                  </li>
                  <li>
                    {doctor.name} sits from {timeText(doctor.start)} to {timeText(doctor.end)} on{" "}
                    {doctor.days.length === 6 ? "Monday to Saturday" : doctor.days.map((day) => dayNames[day]).join(", ")}.
                  </li>
                  <li>So nobody is inside and the board shows two dashes. Move the clock to see it count.</li>
                </ol>
              )}
              <p className="small mt-4">
                This is the planned turn. In a real clinic some visits run long, so the desk would correct the board.
              </p>
            </div>
            <form className="clock" onSubmit={(event) => event.preventDefault()}>
              <h2>Try another time</h2>
              <label>
                Day
                <select value={clock?.day ?? 1} disabled={!clock} onChange={(event) => move({ day: Number(event.target.value) })}>
                  {dayNames.map((name, day) => (
                    <option key={name} value={day}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="flex justify-between gap-3">
                  Time <output>{clock ? timeText(clock.minute) : ""}</output>
                </span>
                <input
                  type="range"
                  min={clinic.open - 60}
                  max={clinic.close + 60}
                  step={5}
                  disabled={!clock}
                  value={clock?.minute ?? clinic.open}
                  aria-valuetext={clock ? timeText(clock.minute) : undefined}
                  onChange={(event) => move({ minute: Number(event.target.value) })}
                />
              </label>
              <div className="flex flex-wrap gap-3">
                <button type="button" className="button button-plain" onClick={showBusy}>
                  Busy Monday
                </button>
                <button type="button" className="button button-plain" disabled={!moved} onClick={() => setMoved(null)}>
                  Back to now
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section id="doctors" className="page section">
        <h2 className="title">Five doctors, four rooms</h2>
        <p className="lead">
          A lit window means the doctor is in{moved ? " at the time you chose above" : " right now"}.
        </p>
        <Doors clock={clock} />
        <Timetable clock={now} />
      </section>
    </>
  );
}
