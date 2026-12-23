import type { Metadata } from "next";
import Image from "next/image";
import { AppointmentForm } from "@/components/appointment-form";
import { SectionHeading } from "@/components/blocks";
import { clinicData } from "@/lib/clinic-data";

export const metadata: Metadata = { title: "Appointments" };

export default function AppointmentsPage() {
  return (
    <main className="mx-auto max-w-[1300px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[36px] bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)] lg:p-10">
          <SectionHeading as="h1" eyebrow="Appointments" title="Request a visit to CarePlus." />
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Choose a day and time that suit you, and say briefly what you need.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="overflow-hidden rounded-[24px] bg-slate-100">
              <div className="relative aspect-[4/3]">
                <Image
                  src={clinicData.images.consultation}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="rounded-[24px] bg-[linear-gradient(135deg,#eff6ff,#f0fdf4)] p-5 text-sm leading-7 text-slate-600">
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">How this works</div>
              <p className="mt-3">
                This page shows how a request would look. The form is not connected to the clinic, so no visit is
                booked.
              </p>
            </div>
          </div>
        </div>
        <AppointmentForm />
      </div>
    </main>
  );
}
