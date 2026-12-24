import Link from "next/link";
import { contact } from "@/lib/clinic-data";
import { navLinks } from "@/lib/nav-links";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page">
        <p>
          <b>CarePlus is made up.</b> The doctors, hours, fees and contact details are invented to show how a clinic site
          could work. In a real emergency in India, call 112.
        </p>
        <nav aria-label="Footer">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <a href="https://github.com/sps-exe/careplus-multispeciality-clinic">Code on GitHub</a>
        </nav>
        <p>
          {contact.place}
          <br />
          {contact.phone}
          <br />
          <span className="break-all">{contact.email}</span>
        </p>
      </div>
    </footer>
  );
}
