import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-poppins"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sps-exe.github.io"),
  title: {
    default: "CarePlus Multispeciality Clinic, Kanpur (design trial)",
    template: "%s | CarePlus (design trial)"
  },
  description:
    "A six-page website design trial for CarePlus Multispeciality Clinic in Kanpur. Not the clinic's official website.",
  // Keeps patients from finding the trial in search results.
  robots: { index: false }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-slate-900 focus:px-5 focus:py-3 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <aside aria-label="About this website" className="bg-amber-100 px-4 py-2.5 text-center text-sm leading-6 text-amber-950">
          <strong>Design trial, not the clinic&apos;s official website.</strong> You cannot book here, and the contact
          details, doctors, prices and reviews may not be accurate.
        </aside>
        <SiteHeader />
        <div id="content" tabIndex={-1} className="outline-none">
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
