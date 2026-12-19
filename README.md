# DrivePulse Website

Premium React landing page for advertising the DrivePulse app and its fleet dashboard.

> **Documentation:** full project docs live in `../docs/` (see `../docs/WEBSITE.md` and `../docs/README.md`).

## Stack

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## What the website showcases

- Android app download and live trip workflow
- GPS, accelerometer, and gyroscope capture
- Rule-based scoring plus optional ML risk probability
- Confidence-aware results, generated events, route playback, and review
- Fleet administration, driver oversight, and multilingual support
- Partner API: company-owned logins, API-key access, tenant isolation, and compact trip-summary ingestion

## Documentation map

- [Website guide](../docs/WEBSITE.md) — page structure and content editing rules
- [Project docs](../docs/README.md) — complete product and engineering documentation
- [Backend integration](../backend/README.md) — partner API and company connection contract

## Source map

```text
src/App.tsx                 Page composition, navigation, and section layout
src/data/siteContent.ts    Marketing copy, features, plans, FAQs, and stats
src/components/marketing/  Product scenes and animated demos
src/components/ui/         Buttons, counters, titles, and shared primitives
public/                     APK and favicon/static assets
```

## Commands

```bash
npm install
npm run dev
npm run build
```

## Notes

- The landing page lives in `src/App.tsx` with reusable UI and showcase components in `src/components`.
- Download CTAs lead to `/download`, which provides APK details and installation steps before linking to the bundled APK.
- The privacy overview is at `/privacy`; update it when data handling, account controls, or retention behavior changes.
