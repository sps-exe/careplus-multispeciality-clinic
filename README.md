# CarePlus Multispeciality Clinic

A six-page website design for a multispeciality clinic in Kanpur.

**See it: https://sps-exe.github.io/careplus-multispeciality-clinic/**

![Home page with a large hero photo, booking and services buttons, and an introduction to the clinic](docs/home.webp)

> This is a design trial, not the clinic's official website. Contact details, doctors, prices and reviews may not be accurate, and you cannot book an appointment here.

## Why

It is a trial build that shows how a small clinic could present its services, doctors, opening hours and location, and how an appointment request would look.

## What it does

- Six pages: Home, About, Services, Doctors, Appointments and Contact
- Works on phones, tablets and desktops, with a menu you can use from the keyboard
- Checks an appointment request for missing details, past dates, Sundays and times outside opening hours, then says clearly that nothing was sent
- Shows common questions and a Google map of the area
- Loads each photo at the size the screen needs

## How it works

The site is built with Next.js, React and Tailwind CSS and exported as plain HTML files. There is no server or database.

| Path | Purpose |
| --- | --- |
| `src/lib/clinic-data.ts` | Contact details, services, reviews, questions and photos |
| `src/app/` | One folder for each page |
| `src/components/` | Header, footer, appointment form and shared blocks |
| `tests/` | Checks on the finished pages: links, files and the trial notice |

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

- The appointment form is not connected to anything. Nothing you type is sent or saved.
- Photos are stock images loaded from Unsplash. They do not show the clinic, its staff or its patients.
- The map marks the Swaroop Nagar area, not an exact address.
- The site asks search engines not to list it, so patients do not mistake it for the real one.
