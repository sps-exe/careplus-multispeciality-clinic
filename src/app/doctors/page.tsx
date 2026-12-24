import type { Metadata } from "next";
import { Doors, Timetable } from "@/components/doors";

export const metadata: Metadata = { title: "Doctors" };

export default function DoctorsPage() {
  return (
    <main className="page section">
      <h1 className="title">Doctors and their days</h1>
      <p className="lead">A lit window means the doctor is in right now, by the clock in Kanpur. All five are invented and drawn.</p>
      <Doors details />
      <Timetable />
    </main>
  );
}
