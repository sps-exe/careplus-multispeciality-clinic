import { ClinicToday } from "@/components/clinic-today";
import { Treatments } from "@/components/treatments";
import { contact, faq } from "@/lib/clinic-data";

export default function HomePage() {
  return (
    <main>
      <ClinicToday />

      <section className="page section">
        <h2 className="title">What we treat, and who sees you</h2>
        <Treatments />
      </section>

      <section className="wall">
        <div className="page section">
          <h2 className="title">Before you come</h2>
        <div className="faq">
          {faq.map((item) => (
            <div key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
        <a href={contact.map} className="text-link mt-8 inline-block">
          Open Kanpur in Google Maps
        </a>
        </div>
      </section>
    </main>
  );
}
