import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "How it works" };

export default function AboutPage() {
  return (
    <main className="page section">
      <h1 className="title">How this site works</h1>
      <p className="lead">
        In many small clinics you take a paper token and sit for an hour, because nobody can say when your number will
        come. This design answers that before you leave home.
      </p>
      <ol className="story">
        <li>
          <h2>It reads the time in Kanpur</h2>
          <p>
            Your phone may be in another country. The site takes world time and adds 5 hours 30 minutes, which is right all
            year because India has no summer time.
          </p>
        </li>
        <li>
          <h2>It looks at the timetable</h2>
          <p>Each doctor has days, a start, an end and a planned visit length. A doctor is in when all of them fit the time.</p>
        </li>
        <li>
          <h2>It works out the number</h2>
          <p>Minutes since the start, divided by the visit length, gives the visits already finished. The next one is inside now.</p>
          <p className="example">
            11:25 AM, started at 9:00 AM: 145 minutes. 145 ÷ 10 = 14.5, so 14 are finished and token <b>15</b> is inside.
          </p>
        </li>
        <li>
          <h2>Your token uses the same sum</h2>
          <p>So the number on your slip lights up on the board at the time you chose.</p>
        </li>
      </ol>
      <h2 className="title mt-12">What is real</h2>
      <div className="faq">
        <div>
          <h3>Real</h3>
          <p>The clock, the timetable rules, the token sum and the checks in the form. They run in your browser.</p>
        </div>
        <div>
          <h3>Invented</h3>
          <p>
            The clinic, its doctors, hours, fees and contact details. Nothing is sent, saved or booked. A real clinic would need a
            server so that two people cannot take the same token.
          </p>
        </div>
      </div>
      <p className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="button">
          Try the board
        </Link>
        <a href="https://github.com/sps-exe/careplus-multispeciality-clinic" className="button button-plain">
          Read the code
        </a>
      </p>
    </main>
  );
}
