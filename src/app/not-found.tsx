import Link from "next/link";
import { SectionHeading } from "@/components/blocks";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-[1300px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[36px] bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)] lg:p-10">
        <SectionHeading as="h1" eyebrow="404" title="This page does not exist." />
        <Link href="/" className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
