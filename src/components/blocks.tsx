export function SectionHeading({
  eyebrow,
  title,
  dark,
  as: Heading = "h2"
}: {
  eyebrow: string;
  title: string;
  dark?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div>
      <div className={`text-sm font-semibold uppercase tracking-[0.22em] ${dark ? "text-cyan-200" : "text-blue-700"}`}>
        {eyebrow}
      </div>
      <Heading className={`mt-3 max-w-2xl font-[family-name:var(--font-poppins)] text-3xl font-semibold leading-tight sm:text-4xl ${dark ? "text-white" : "text-slate-900"}`}>
        {title}
      </Heading>
    </div>
  );
}

export function TestimonialCard({
  quote,
  name
}: {
  quote: string;
  name: string;
}) {
  return (
    <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
      <div aria-hidden="true" className="text-3xl leading-none text-blue-600">“</div>
      <p className="mt-3 text-sm leading-7 text-slate-600">{quote}</p>
      <div className="mt-5 text-sm font-semibold text-slate-900">{name}</div>
    </div>
  );
}
