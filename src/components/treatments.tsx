import Link from "next/link";
import { Portrait } from "./portrait";
import { doctors, treatments } from "@/lib/clinic-data";

export function Treatments({ details }: { details?: boolean }) {
  return (
    <ul className="treatments">
      {treatments.map((treatment) => {
        const who = doctors.filter((doctor) => treatment.doctors.includes(doctor.id));
        return (
          <li key={treatment.title}>
            <h3>{treatment.title}</h3>
            <div>
              <p>{treatment.text}</p>
              {details && <p className="small">Bring: {treatment.bring}.</p>}
            </div>
            <p className="treatment-who">
              <span className="faces">
                {who.map((doctor) => (
                  <Portrait key={doctor.id} look={doctor.look} />
                ))}
              </span>
              {who.map((doctor) => doctor.name).join(" or ")}
            </p>
            <Link href={`/appointments?doctor=${who[0].id}`} className="text-link" aria-label={`Take a token for ${treatment.title}`}>
              Take a token
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
