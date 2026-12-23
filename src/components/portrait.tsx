import type { Look } from "@/lib/clinic-data";

/** A drawn face for an invented doctor. */
export function Portrait({ look, className }: { look: Look; className?: string }) {
  const { skin, hair, shirt, style, glasses, face } = look;
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {style === "long" && <path d="M30 52c0-24 14-36 30-36s30 12 30 36v42H30z" fill={hair} />}
      {style === "bob" && <path d="M28 54c0-26 15-38 32-38s32 12 32 38c0 12-3 20-8 24H36c-5-4-8-12-8-24z" fill={hair} />}
      {style === "bun" && <circle cx="60" cy="17" r="11" fill={hair} />}
      <path d="M12 120c1-22 14-32 34-35h28c20 3 33 13 34 35z" fill="#fff" />
      <path d="M46 85l14 24 14-24z" fill={shirt} />
      <path d="M50 72h20v14c-3 7-17 7-20 0z" fill={skin} />
      <path d="M50 78c6 6 14 6 20 0v4c-6 6-14 6-20 0z" fill="#000" opacity=".12" />
      <path d="M45 85l-6 12 11 4 10 12-13-28zM75 85l6 12-11 4-10 12 13-28z" fill="#e3ebe6" />
      <circle cx="37" cy="55" r="5" fill={skin} />
      <circle cx="83" cy="55" r="5" fill={skin} />
      <path d="M38 48c0-16 9-24 22-24s22 8 22 24c0 19-9 32-22 32S38 67 38 48z" fill={skin} />
      {style === "short" && <path d="M36 50c-3-21 8-32 25-32 17 0 26 11 23 32-2-9-6-14-10-16-9 4-22 4-29 1-4 3-7 8-9 15z" fill={hair} />}
      {style === "bun" && <path d="M36 52c-3-21 9-31 24-31s27 10 24 31c-3-12-11-19-24-19s-21 7-24 19z" fill={hair} />}
      {(style === "long" || style === "bob") && <path d="M36 54c-4-22 8-33 24-33s28 11 24 33c-2-10-8-17-17-20-6 8-22 7-31 20z" fill={hair} />}
      {face === "beard" && <path d="M38 52c2 8 5 12 10 11 4-4 20-4 24 0 5 1 8-3 10-11 1 18-9 30-22 30S37 70 38 52z" fill={hair} />}
      <path d="M45 46q5-3 10 0M65 46q5-3 10 0" stroke={hair} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="50" cy="53" r="2.6" fill="#1b1b1b" />
      <circle cx="70" cy="53" r="2.6" fill="#1b1b1b" />
      <path d="M60 53l-3 9h5" stroke="#000" strokeOpacity=".3" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M52 68q8 7 16 0" stroke={face === "beard" ? "#f3d9c5" : "#6d2f22"} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      {glasses && (
        <g fill="none" stroke="#1b1b1b" strokeWidth="2">
          <rect x="42" y="47" width="15" height="12" rx="5" />
          <rect x="63" y="47" width="15" height="12" rx="5" />
          <path d="M57 52h6" />
        </g>
      )}
      <path d="M32 120V100M88 120V100" stroke="#c9d6ce" strokeWidth="2" />
    </svg>
  );
}
