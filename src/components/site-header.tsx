"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/nav-links";

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  useEffect(() => setIsMenuOpen(false), [pathname]); // the browser's Back button changes the page too

  return (
    <header onKeyDown={(event) => event.key === "Escape" && setIsMenuOpen(false)} className="site-header">
      <div className="page">
        <Link href="/" className="brand" onClick={() => setIsMenuOpen(false)}>
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <rect width="40" height="40" rx="6" fill="#0f4c3a" />
            <path d="M16 9h8v7h7v8h-7v7h-8v-7H9v-8h7z" fill="#fff8e7" />
          </svg>
          CarePlus
        </Link>
        <button type="button" className="menu-button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-expanded={isMenuOpen} aria-controls="menu">
          {isMenuOpen ? "Close" : "Menu"}
        </button>
        <nav id="menu" aria-label="Main" data-open={isMenuOpen}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => setIsMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link href="/appointments" className="button" aria-current={pathname === "/appointments" ? "page" : undefined} onClick={() => setIsMenuOpen(false)}>
            Take a token
          </Link>
        </nav>
      </div>
    </header>
  );
}
