import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  metadataBase: new URL("https://sps-exe.github.io"),
  title: {
    default: "CarePlus, Kanpur: know your turn (fictional clinic)",
    template: "%s | CarePlus (fictional clinic)"
  },
  description:
    "A design for a fictional family clinic in Kanpur. A waiting-room board works out whose turn it is from the time and the timetable."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#content" className="skip">
          Skip to content
        </a>
        <aside aria-label="About this website" className="notice">
          CarePlus is a fictional clinic. Its doctors, hours, fees and contact details are invented.
        </aside>
        <noscript>
          <p className="notice">The board and the token form need JavaScript. The timetable can be read without it.</p>
        </noscript>
        <SiteHeader />
        <div id="content" tabIndex={-1} className="outline-none">
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
