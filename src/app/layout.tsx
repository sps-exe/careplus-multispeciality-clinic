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
    default: "CarePlus Multispeciality Clinic, Kanpur (fictional demo)",
    template: "%s | CarePlus (fictional demo)"
  },
  description:
    "A six-page website design for CarePlus, a fictional multispeciality clinic in Kanpur."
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
          CarePlus is a fictional clinic: its doctor, reviews, numbers and contact
          details are invented.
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
