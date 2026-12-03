# Notes for contributors and coding agents

Read `README.md` first. Project rules that must hold after any change:

- **Public site.** No account, login, session or authentication of any kind.
- **No database.** Nothing a visitor types is stored. Booking and contact requests leave through `wa.me` links built in `src/lib/booking.js`.
- **Booking page = Calendly inline widget** (`src/components/booking/CalendlyEmbed.jsx`, URL in `config.booking.calendlyUrl`). Calendly hosts are allowed in the CSP in `vite.config.js`. The Google Calendar code below is no longer used by the booking page.
- **Google Calendar (legacy) is read-only.** Only `src/lib/google-calendar.server.js` talks to Google, with the `calendar.freebusy` scope, from server-function handlers in `src/lib/booking-fns.js`. Secrets come from `process.env` (`GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_CALENDAR_ID`); never `VITE_`, never imported from client code. Server functions return only start times and a status.
- **Never show a slot Google did not confirm.** Any calendar failure means status `unavailable` and no slot.
- **Three languages.** `src/content/fr.js`, `en.js`, `ar.js` keep identical keys; Arabic pages render `dir="rtl"` (see `src/routes/__root.jsx`). 39 public URLs (see `src/lib/i18n.js` and `src/routes/sitemap[.]xml.js`).
- **Images** live in `public/images/` and are referenced from `src/content/images.js`.
- **Deployment** targets Vercel through the Nitro Vite plugin (`vite.config.js`). Security headers are set there (`routeRules`).
- Before committing: `npm test`, `npm run lint`, `npm run build`.
