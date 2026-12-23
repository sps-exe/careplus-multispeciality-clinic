"use client";

import { useState } from "react";

const fieldStyles = (dark?: boolean) =>
  `w-full min-w-0 rounded-2xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
    dark
      ? "border-white/40 bg-white/10 text-white placeholder:text-white/70 focus:ring-white [color-scheme:dark]"
      : "border-slate-400 bg-white text-slate-900 placeholder:text-slate-500 focus:ring-blue-600"
  }`;

const labelStyles = (dark?: boolean) =>
  `text-xs font-semibold uppercase tracking-[0.18em] ${dark ? "text-white/80" : "text-slate-600"}`;

export function AppointmentForm({ dark }: { dark?: boolean }) {
  const [checked, setChecked] = useState(false);

  return (
    <div
      className={`rounded-[28px] p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)] ${
        dark ? "bg-white/10 backdrop-blur" : "bg-[linear-gradient(135deg,#eff6ff,#f0fdf4)]"
      }`}
    >
      <div className={`text-sm font-medium ${dark ? "text-white/90" : "text-slate-600"}`}>Appointment Request</div>
      {/* method="dialog" keeps the browser from putting patient details in the URL if the script has not loaded */}
      <form
        method="dialog"
        className="mt-5 grid gap-3"
        onChange={() => setChecked(false)}
        onSubmit={(event) => {
          event.preventDefault();
          setChecked(true);
        }}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Full Name" name="name" autoComplete="name" placeholder="Enter your full name" pattern=".*\S.*" title="Enter your name" required dark={dark} />
          <Field label="Phone Number" name="phone" type="tel" autoComplete="tel" placeholder="Enter phone number" pattern="\+?[0-9 \-]{10,16}" title="Use at least 10 digits" required dark={dark} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Email (optional)" name="email" type="email" autoComplete="email" placeholder="Enter email address" dark={dark} />
          <Field
            label="Preferred Date"
            name="date"
            type="date"
            required
            dark={dark}
            onFocus={(event) => {
              event.currentTarget.min = new Date().toLocaleDateString("en-CA");
            }}
            onChange={(event) => {
              const isSunday = new Date(event.currentTarget.value).getUTCDay() === 0;
              event.currentTarget.setCustomValidity(isSunday ? "The clinic is open Monday to Saturday." : "");
            }}
          />
        </div>
        <Field label="Preferred Time (9 AM – 8 PM)" name="time" type="time" min="09:00" max="20:00" required dark={dark} />
        <label className="grid gap-2">
          <span className={labelStyles(dark)}>Message (optional)</span>
          <textarea name="message" placeholder="Tell us briefly what you need" rows={4} className={fieldStyles(dark)} />
        </label>
        <button
          type="submit"
          className="mt-1 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-700 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-blue-600/25 transition hover:scale-[1.01]"
        >
          Request Appointment
        </button>
        <p className={`text-xs leading-6 ${dark ? "text-white/80" : "text-slate-600"}`}>
          This is a design trial. The form checks your entries but does not send or save them.
        </p>
        <p role="status" className={`text-sm font-medium ${dark ? "text-white" : "text-slate-900"}`}>
          {checked && "Your entries look complete, but nothing was sent and no appointment was booked."}
        </p>
      </form>
    </div>
  );
}

function Field({ label, dark, ...input }: { label: string; dark?: boolean } & React.ComponentProps<"input">) {
  return (
    <label className="grid content-start gap-2">
      <span className={labelStyles(dark)}>{label}</span>
      <input className={fieldStyles(dark)} {...input} />
    </label>
  );
}
