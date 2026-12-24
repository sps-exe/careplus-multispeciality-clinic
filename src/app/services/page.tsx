import type { Metadata } from "next";
import Image from "next/image";
import { Treatments } from "@/components/treatments";
import heart from "@/photos/heart-model.webp";
import stethoscope from "@/photos/stethoscope.webp";
import vials from "@/photos/vaccine-vials.webp";

export const metadata: Metadata = { title: "Treatments" };

export default function ServicesPage() {
  return (
    <main className="page section">
      <h1 className="title">What we treat, and what to bring</h1>
      <p className="lead">Five kinds of visit. We do not do surgery, dentistry or emergencies.</p>
      <Treatments details />
      <div className="photos">
        {[
          { src: stethoscope, alt: "A stethoscope on a desk next to a laptop" },
          { src: heart, alt: "A plastic model of a heart" },
          { src: vials, alt: "Glass vials of vaccine" }
        ].map((photo) => (
          <Image key={photo.alt} src={photo.src} alt={photo.alt} />
        ))}
      </div>
    </main>
  );
}
