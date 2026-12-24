# CarePlus

A website for a made-up clinic in Kanpur that tells you when your turn will come.

**See it: https://sps-exe.github.io/careplus-multispeciality-clinic/**

![A waiting-room board with red lamps shows that token 27 is with Dr. Arjun Mehta in room 1](docs/home.webp)

> CarePlus is a fictional clinic. Its doctors, hours, fees and contact details are invented.

## Why

In many small clinics you take a paper token and wait for an hour, because nobody can say when your number will come. If every visit has a planned length, the time alone tells you.

## What it does

- A board shows which token each doctor is seeing now, by the clock in Kanpur, and explains the sum in four lines
- You can move the clock to any day and time and watch the board change
- Five doctors with their days, hours, room and fee; the window in a door lights up when the doctor is in
- A form checks your request and prints a sample token. It knows each doctor's days, leaves out times that have passed and checks the mobile number
- Works on phones and with the keyboard

## How the number is worked out

```
token = (minutes since the doctor started ÷ minutes per visit), rounded down, + 1
1:25 PM, started 9:00 AM, 10 minutes a visit:  265 ÷ 10 = 26.5, so 26 are finished and token 27 is inside
```

The board and the form use the same function, so your number lights up at the time you chose.

## The code

Next.js, React, TypeScript and Tailwind CSS, exported as plain HTML files. There is no server or database.

| Path | Purpose |
| --- | --- |
| `src/lib/queue.ts` | Kanpur time, open or closed, token numbers, free times, form checks |
| `src/lib/clinic-data.ts` | Doctors, treatments, questions |
| `src/components/` | Board, doors, token form, drawn portraits |
| `tests/` | Tests for the rules above and checks on the finished pages |
| `scripts/old-page.mjs` | Sends browsers that still hold the first version to the new one |

A push to `main` runs the checks, builds the site and publishes it to GitHub Pages.

## Run it locally

Needs [Node.js](https://nodejs.org) 22.18 or newer.

```bash
git clone https://github.com/sps-exe/careplus-multispeciality-clinic.git
cd careplus-multispeciality-clinic
npm install
npm run dev
```

Open http://localhost:3000. To run the tests, use `npm run build` and then `npm test`.

## Limits

- Nothing you type is sent, saved or booked. A real clinic would need a server so that two people cannot take the same token.
- The board shows the planned turn. It does not know when a visit runs long, and it knows no holidays.

Photos are from Unsplash ([details](src/photos/LICENSE.md)). The Mukta font is under the [SIL Open Font License](src/fonts/OFL.txt).
