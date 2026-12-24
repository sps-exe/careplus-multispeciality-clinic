import type { Metadata } from "next";
import { TokenForm } from "@/components/token-form";

export const metadata: Metadata = { title: "Take a token" };

export default function AppointmentsPage() {
  return (
    <main className="wall">
      <div className="page section">
        <h1 className="title">Take a token</h1>
        <p className="lead">Choose a doctor, a day and a time. The slip shows your number and how it was worked out.</p>
        <TokenForm />
      </div>
    </main>
  );
}
