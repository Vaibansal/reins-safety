# reins.

> You hold the reins.

A women's safety app — built for India, built with care.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Build

```bash
npm run build
npm run preview
```

## Stack

- Vite + React 18
- Tailwind (layout only — palette is custom CSS variables)
- Framer Motion
- React Router v6
- Lucide React icons
- Fonts: Syne (display) + DM Sans (UI)
- All state in a React Context + localStorage. No backend.

## Screens

- `/`         Home — greeting, hero actions, quick grid
- `/journey`  Journey Guard — animated route map, countdown timer
- `/shield`   Guardian Shield — Whisper / Signal / Storm modes + fake call
- `/map`      Safe Map — community pins with tooltips, filter chips, reports
- `/circle`   My Circle — contacts, alert levels, evidence vault, disguise mode

## Disguise mode

Toggle from `/circle`. The app becomes a working iOS-style calculator.
To return: tap `=` five times within ~2 seconds.

## Onboarding

Shows on first run. Stored in `localStorage` as `reins_onboarded=1`.
Clear it to see onboarding again.
