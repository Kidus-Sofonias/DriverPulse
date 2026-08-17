# DrivePulse Website

Premium React landing page for advertising the DrivePulse app and its fleet dashboard.

> **Documentation:** full project docs live in `../docs/` (see `../docs/WEBSITE.md` and `../docs/README.md`).

## Stack

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Commands

```bash
npm install
npm run dev
npm run build
```

## Notes

- The landing page lives in `src/App.tsx` with reusable UI and showcase components in `src/components`.
- The current `Download App` CTA points to the final CTA section so the site works end to end without assuming a public APK/store URL.
- When you have a real Play Store, App Store, or hosted APK link, update `downloadHref` in `src/App.tsx`.
