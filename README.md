# Fitness Buddy (concept demo)

A pitch demo by BSX Agency for Fitness Buddy, home personal training in Ahmedabad.
It is not the official website, and search engines are told not to list it.

## Run it

    npm ci
    npm run dev

Open http://localhost:3000

## Where things are

| Folder | What it holds |
|---|---|
| app | Pages, fonts, colours (globals.css) |
| components | Header, footer, buttons |
| components/hero | The doorbell |
| components/home | The scroll that walks through the door |
| components/living-room | The 3D room (room-scene.ts) and the goal picker |
| components/how-it-works | The three steps and the travelling buddy |
| components/text-strip | The moving band of text |
| components/services | The six service cards and their moving icons |
| components/session | The 60-minute story with the clock |
| components/trainers | Sample trainer badges |
| components/plans | Sample plans as weeks of doorbells |
| components/questions | Common questions |
| components/booking | The booking form (demo, sends nothing) and the Send button |
| components/services-page | The lift panel and the six floors |
| components/about | The three locks |
| components/contact | The lobby board |
| components/not-found | The open door with nobody home |
| lib/service-details.ts | Longer texts for the Services page |
| lib/booking.ts | Checks the form answers |
| lib/services.ts | Names and texts of the services |
| assets/services | The six service photos (AI-made examples) |
| assets/story | The five pictures of the 60-minute story |
| assets | Logo, mascot and still pictures of the room |
| lib/site.ts | Site name, menu links, button text |
| DESIGN.md | Design rules |

The logo and mascot belong to Fitness Buddy. Fonts: Baloo Bhai 2 and Figtree (SIL Open Font License).
Components adapted from other libraries are listed in THIRD-PARTY-NOTICES.md.

## Security

What this demo does:

- The booking form checks its answers in the browser and sends or saves nothing. The browser also blocks any form from sending.
- No cookies, no tracking, no analytics, no outside scripts, no secret keys.
- Security headers are in next.config.ts. All package versions are locked.

What the real website needs before it takes real bookings:

- Server-side checks, rate limits and spam protection on the booking form.
- A strict content security policy with nonces, in place of 'unsafe-inline' for scripts.
- Admin login with strong passwords and two-step sign-in, a private database and backups.
- A privacy notice and consent that follow India's DPDP rules, with a way to delete someone's details.
- Payments only through the provider's own checkout page.
- A full security test before launch, then regular updates.
