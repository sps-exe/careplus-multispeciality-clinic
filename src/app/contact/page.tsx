import type { Metadata } from "next";
import { Timetable } from "@/components/doors";
import { contact } from "@/lib/clinic-data";

export const metadata: Metadata = { title: "Hours and map" };

export default function ContactPage() {
  return (
    <main className="page section">
      <h1 className="title">Hours and map</h1>
      <p className="lead">Open Monday to Saturday, 9 AM to 8 PM. Closed on Sunday.</p>
      <Timetable />
      <div className="faq">
        <div>
          <h2>Where</h2>
          <p>{contact.place}. A made-up clinic has no street address, so the map opens on the city.</p>
          <a href={contact.map} className="button mt-4">
            Open in Google Maps
          </a>
        </div>
        <div>
          <h2>Phone and email</h2>
          <p>
            {contact.phone}
            <br />
            <span className="break-all">{contact.email}</span>
          </p>
          <p className="small mt-2">Both are placeholders and reach nobody.</p>
        </div>
      </div>
    </main>
  );
}
