# Drive Pulse — Website Redesign Design & Structural Plan

**Product:** Drive Pulse — AI-powered driver safety & fleet intelligence platform  
**Site:** Marketing website + APK download landing page  
**Stack (existing):** React 19 + Vite + Tailwind CSS + Framer Motion + Lucide React  
**Aesthetic target:** Brutalist UI × Apple-inspired premium design ("Premium Brutalism")

---

## 1. Design Strategy — Brutalism Fused with Apple Principles

### 1.1 The Fusion Thesis

"Premium Brutalism" — the raw structural honesty of Brutalism (bold type, strong borders, offset/asymmetric composition, exposed hierarchy) tempered by Apple's restraint (generous whitespace, high-quality typography, subtle depth, smooth motion, premium product photography).

| Brutalist Element | Apple Element | Fusion Result |
|---|---|---|
| Thick black/white borders (1–2px) | Soft rounded corners (24–40px) | Bold bordered panels with deep rounding |
| High-contrast ink-white typography | Generous leading & letter spacing | Large display type with Air-like breathing room |
| Asymmetric, offset compositions | Strict grid alignment | Offset elements snapped to an invisible modular grid |
| Raw, exposed structure (no fake chrome) | Subtle shadows, blurs, glassmorphism | Border-defined panels with soft glows behind |
| Mono/chunky buttons | Rounded pill CTAs | Full-width pill buttons with heavy borders |
| Distinct visual noise / grain | Clean, minimal backgrounds | Noise texture confined to background orbs only |

### 1.2 Core Design Tenets

1. **Typography first.** The layout is driven by type scale, not decoration. Headlines are large, slightly tighter leading; body copy is spacious and legible.
2. **Structure over chrome.** No faux-3D bezels, gradients, or skeuomorphism. Depth comes from borders, shadows, and layering — never from fake gloss.
3. **High-energy → high-trust.** The home page is bold and kinetic; sub-pages settle into a calmer, more technical rhythm.
4. **Mobile-first, desktop-amplified.** Brutalist compositions scale better on large screens where offset elements have room to breathe.
5. **Every section has a "hook" visual.** A 3D device render, a placeholder video, or a stylized 3D scene anchors each content block.

### 1.3 Tone & Voice

- Confident, technical, but accessible.
- Short headlines; scannable sub-copy.
- Avoid marketing fluff; lead with capability and evidence (scores, events, languages, infrastructure status).

---

## 2. Visual Identity System

### 2.1 Color Palette (dark mode base)

| Role | Token | Hex | Usage |
|---|---|---|---|
| Background | `bg-ink` | `#06111f` | Page background |
| Panel | `bg-slate` | `#0f1b2d` | Cards, sections |
| Border | `border-white/10` | rgba(255,255,255,0.10) | Brutalist structure lines |
| Primary accent | `sky` | `#7dd3fc` | CTAs, primary highlights |
| Secondary accent | `aqua` | `#5eead4` | Tech, scoring, data |
| Success accent | `lime` | `#c7f36b` | Safe, active, good states |
| Warning accent | `peach` | `#ffb780` | Risk, alerts, review |
| Text primary | `text-white` | `#ffffff` | Headlines |
| Text secondary | `text-mist` | `#99acc4` | Body, captions |
| Inverse text | `text-slate` | `#0f1b2d` | On light accent backgrounds |

### 2.2 Typography

| Role | Font | Weights | Use |
|---|---|---|---|
| Display | Space Grotesk (or Inter Tight) | 500, 600, 700, 800 | Headlines, section titles, stats |
| Body | Manrope (or Inter) | 400, 500, 600 | Body copy, UI labels, captions |
| Mono | JetBrains Mono | 400, 500 | Scores, version numbers, timestamps |

**Type scale (rem):**
- `text-6xl` / `text-7xl` — Hero headline
- `text-4xl` / `text-5xl` — Section kicker
- `text-2xl` / `text-3xl` — Card titles
- `text-lg` / `text-base` — Body
- `text-sm` / `text-xs` — Captions, metadata

### 2.3 Spacing & Grid

- **Base unit:** 8px modular scale (4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96)
- **Container:** `max-w-7xl` with `px-4 sm:px-6 lg:px-8`
- **Section padding:** `py-24 sm:py-28 lg:py-32`
- **Border radius:** `rounded-[28px]` (panels), `rounded-[40px]` (large shells), `rounded-full` (pills)

### 2.4 Motion Principles (Framer Motion)

- **Entrance:** `initial={{ opacity: 0, y: 26 }}` → `animate={{ opacity: 1, y: 0 }}`, spring easing `[0.22, 1, 0.36, 1]`
- **Hover:** `whileHover={{ scale: 1.02 }}`, magnetic pull on CTAs
- **Scroll:** `whileInView` with `viewport={{ once: true, amount: 0.2 }}`
- **Parallax:** `useScroll` + `useTransform` for background orbs and floating stats
- **Duration:** 0.5–0.8s entrances; 0.28s accordion/expand

---

## 3. Visual Mockups & Placeholder Asset Specification

Since app screenshots and labels will be supplied later, all visuals below are **high-fidelity placeholders** with explicit swap instructions.

### 3.1 Placeholder Categories

| Category | Format | Dimensions | Placeholder Source | Swap Target |
|---|---|---|---|---|
| Phone render (hero) | 3D device PNG/WebP | 900×1600 | Abstract glass phone showing trip score UI | Real phone screenshot |
| Laptop render (admin) | 3D device PNG/WebP | 1400×900 | Minimal MacBook showing fleet dashboard | Real admin dashboard screenshot |
| Tablet render | 3D device PNG/WebP | 1024×768 | iPad showing route playback / 3D replay | Real tablet screenshot |
| Hero video | MP4 (looping, muted) | 1920×1080 | Abstract sensor-wave / motion-graphic loop | App in-action video |
| Feature videos | MP4 (hover/click) | 800×450 | Per-feature micro-loops (braking, turning, scoring) | Feature demo clips |
| 3D vehicle replay | WebGL canvas placeholder | 600×400 | Wireframe car on a route path | Actual 3D replay engine embed |
| Abstract backgrounds | SVG / CSS gradients | Full-bleed | Noise orbs, radial glows (existing) | Custom brand abstracts |
| Icons | Lucide React + custom SVG | 24×24–48×48 | Existing lucide set | Brand icon set |

### 3.2 Placeholder Component Library (to build)

Create these reusable components under `src/components/placeholders/`:

- `<DeviceRender type="phone"|"laptop"|"tablet" src={url} alt={label} />` — 3D device frame with screen content area
- `<PlaceholderVideo src={url} poster={url} loop muted />` — Video with fallback poster
- `<ScreenMock content="..." />` — Styled screen bezel showing a UI wireframe
- `<ThreeDMount url={glbUrl} />` — Optional React Three Fiber mount for the 3D vehicle (deferred)

### 3.3 Placeholder Swap Convention

Every placeholder asset gets a `data-placeholder="true"` attribute and a comment block:

```tsx
// TODO: Replace with real app screenshot when provided
// Asset: hero-phone.png (900×1600 PNG, transparent bg)
// Label: [supplied by user]
<DeviceRender src="/placeholders/hero-phone.png" alt="..." />
```

Assets go in `public/placeholders/` with a `PLACEHOLDERS.md` inventory.

---

## 4. Information Architecture — Multi-Page Sitemap

The site moves from a **single-page marketing scroll** (existing) to a **multi-page structure**. Each sub-page is a dedicated route with its own URL, layout, and deep-linkable anchor sections.

```
/
├── Home                          (hook landing — all core features, brand identity, APK CTA)
├── ui-ux                         (User Interface / Experience deep-dive)
├── admin                         (Admin Dashboard / Controls deep-dive)
├── scoring                       (Model Scoring System deep-dive)
├── partner                       (Partner API / integrations)
├── download                      (APK download & install guide — standalone or modal)
├── faq                           (Questions before rollout)
└── 404                           (brutalist error page)
```

### 4.1 Navigation Structure

**Primary nav (all pages):**
- Home | UI/UX | Admin | Scoring | Partner | Download | FAQ

**CTA (persistent, right-aligned):** Download APK (pill button)

**Language switcher:** EN / AM / OM (pill, tertiary)

### 4.2 Page Purpose & Audience

| Page | Audience | Goal | Energy |
|---|---|---|---|
| Home | Everyone | Hook → download | High |
| UI/UX | Drivers, product reviewers | Understand the driver experience | Medium-high |
| Admin | Fleet managers, reviewers | Understand oversight & review workflows | Medium |
| Scoring | Technical stakeholders, partners | Trust the score / model transparency | Medium-low (calm, data-dense) |
| Partner | Integrators, CTOs | Evaluate integration fit | Low (technical) |
| Download | Everyone | Install the APK | High (conversion) |

---

## 5. Content Layout — Page-by-Page Section Flows

### 5.1 Home Page (`/`) — High-Impact Hook

**Layout pattern:** Full-bleed dark background, offset 3D device render on the right, bold type on the left. Each section alternates text-left / text-right with a central visual anchor.

| # | Section | Key Visual | Brutalist Touch | Apple Touch |
|---|----|---|---|---|
| 1 | **Hero** | 3D phone render + hero video loop | Oversized headline, thick border frame | Generous whitespace, smooth float animation |
| 2 | **Download CTA** | APK version card + download pill | Heavy bordered panel, offset stats | Glass panel, soft shadow |
| 3 | **How It Works** (5 steps) | Numbered process chips | Exposed step numbers, asymmetric spacing | Clean icons, subtle hover states |
| 4 | **Driver Features** | Grid of tilt cards + phone mockups | Tilt cards with colored glows | Rounded cards, soft borders |
| 5 | **Admin / Fleet** | 3D laptop render | Split layout, dashboard preview | Rounded laptop frame, clean data |
| 6 | **Model Scoring** | Score snapshot card (0.89 confidence) | Big numeric type, event tags | Clean typography, subtle glow |
| 7 | **Live Demo** | Placeholder video (trip playback) | Video with thick border | Autoplay muted loop, poster fallback |
| 8 | **Metrics** | Animated counters | Oversized numbers, grid layout | Smooth counter animation |
| 9 | **Testimonials** | Tilt cards with quotes | Bordered quote cards | Generous leading, author attribution |
| 10| **Use Cases / Plans** | 3 plan cards with accents | Gradient-accented panels | Pill pricing, clean bullets |
| 11| **FAQ** | Accordion list | Heavy border buttons | Smooth expand/collapse |
| 12| **Final CTA** | Two CTAs + feature grid | Full-width glass shell | Centered composition, soft orbs |
| 13| **Footer** | Links, social, email | Thin border-top rule | Minimal, generous padding |

**Transition to sub-pages:** Each major section ends with a "Learn more →" text link pointing to its dedicated sub-page (e.g., Driver Features → `/ui-ux`, Admin → `/admin`, Scoring → `/scoring`).

### 5.2 UI/UX Sub-page (`/ui-ux`) — Driver Experience Deep-Dive

**Audience:** Drivers, product reviewers, UX evaluators.

| Section | Content | Visual Placeholder |
|---|---|---|
| Hero | "The driver experience, by design" + one-liner | 3D phone render showing trip screen |
| Onboarding | Language selection (EN/AM/OM), permissions | Phone mockup wireframe |
| Live Trip | Start trip, elapsed time, sync status | Phone scene (existing, upgraded to 3D render) |
| Score & Reasons | Score, risk band, confidence, plain-language reasons | Score card mockup |
| Events | Hard braking, sharp turns, unstable motion markers | Event timeline wireframe |
| History & Playback | Trip list, route preview, 3D replay entry | Laptop + phone side-by-side |
| Accessibility | Large touch targets, multilingual support, contrast | Icon grid |
| CTA | Download APK | Download pill |

**Flow:** Calm, driver-centric. Soft edges, warm accent colors (aqua/lime). Minimal brutalist aggression — this page is about trust and clarity.

### 5.3 Admin Sub-page (`/admin`) — Fleet Dashboard Deep-Dive

**Audience:** Fleet managers, reviewers, operations.

| Section | Content | Visual Placeholder |
|---|---|---|
| Hero | "Oversight without noise" | 3D laptop render showing fleet dashboard |
| Access model | Driver vs admin roles, role-based unlock | Permission diagram placeholder |
| Live fleet | Real-time driver map, mini 3D vehicle per driver | Map + 3D vehicle placeholder |
| Review queue | Flagged trips, Safe/Risky labels, driver history | Table/mockup wireframe |
| Trip review | Route playback, event ticks, confidence band | 3D replay placeholder |
| Insights | Risk distribution, driver comparison | Chart placeholder (bar/line) |
| CTA | View Dashboard / Contact | Secondary CTA pill |

**Flow:** Data-dense but clean. Cooler accents (sky/peach). Brutalist grid for tables and data panels.

### 5.4 Model Scoring Sub-page (`/scoring`) — Model Transparency Deep-Dive

**Audience:** Technical stakeholders, partners, safety analysts.

| Section | Content | Visual Placeholder |
|---|---|---|
| Hero | "Explainable intelligence, not just a number" | Score snapshot card (0.89) |
| Pipeline | Sensor → features → events → score → confidence | Flow diagram placeholder |
| Rule-based scoring | 0–100 formula, weights, vehicle-aware tuning | Formula card (mono type) |
| ML risk probability | Confidence-aware blending, auto-retrain loop | Model card placeholder |
| Confidence bands | High/medium/low, when to review vs trust | Badge system |
| Event detection | Thresholds, severity, cooldown/dedup | Event tag chips |
| Human review | Labels feed training, promotion criteria | Review workflow placeholder |
| CTA | Partner API / Contact | Technical CTA |

**Flow:** Calm, technical, data-dense. Mono typography for formulas and scores. Minimal color — let the data speak.

### 5.5 Partner Sub-page (`/partner`) — Integration

- API-key access, tenant isolation, replay-safe ingestion
- Compact trip-summary ingestion schema
- Company network directory
- "Talk about integration" mailto CTA
- Visual: API diagram placeholder, key-shaped icon

### 5.6 Download Sub-page (`/download`) — APK Conversion

- APK version, size, build date, platform
- Install instructions (enable unknown sources)
- Direct download button (`/drivepulse.apk`)
- System requirements, languages supported
- Infrastructure status badges (live)

### 5.7 FAQ Sub-page (`/faq`) — standalone accordion (also linked from home)

---

## 6. Section-to-Section Transition Strategy

To maintain seamlessness from the high-energy home to the detailed sub-pages:

1. **Consistent shell:** Same header (logo, nav, language, download CTA) and footer on every page.
2. **Consistent section rhythm:** Every page opens with a Hero (eyebrow → headline → copy → CTA/visual), then content sections, then a terminal CTA.
3. **Progressive disclosure:** Home shows the "what"; sub-pages show the "how" and "why." Links from home sections use the pattern `[Feature] → Learn more → /sub-page`.
4. **Visual continuity:** The 3D device render style (phone/laptop/tablet) is consistent across pages so a user recognizes the same product surface.
5. **Energy gradient:** Home = bold/kinetic → UI/UX = warm/clear → Admin = structured/cool → Scoring = calm/data → Partner = technical/minimal.

---

## 7. Component & Asset Delivery Checklist

### 7.1 New components to create (`src/components/`)

```
components/
  layout/
    Header.tsx        — sticky nav, logo, language, download CTA
    Footer.tsx        — links, social, email
    PageShell.tsx     — wrapper with header + footer + main
  placeholders/
    DeviceRender.tsx  — 3D device frame (phone/laptop/tablet)
    PlaceholderVideo.tsx — video + poster fallback
    ScreenMock.tsx    — UI wireframe inside a device bezel
    ThreeDMount.tsx   — optional WebGL 3D vehicle mount (deferred)
  sections/
    HeroSection.tsx
    FeatureGrid.tsx
    TiltCard.tsx      (existing — keep)
    DashboardScene.tsx (existing — upgrade to 3D laptop render)
    PhoneScene.tsx    (existing — upgrade to 3D phone render)
    LiveTripDemo.tsx  (existing — swap to placeholder video)
```

### 7.2 Data files

- `src/data/siteContent.ts` — expand with sub-page copy, keep single source of truth
- `src/data/navLinks.ts` — add `/ui-ux`, `/admin`, `/scoring`, `/partner`, `/download`

### 7.3 Placeholder assets (`public/placeholders/`)

Create `PLACEHOLDERS.md` inventory listing:
- `hero-phone.png`, `hero-laptop.png`, `hero-tablet.png`
- `hero-video.mp4` (looping)
- `feature-*.mp4` (per-feature micro-loops)
- `vehicle-3d.glb` (optional WebGL)
- `admin-dashboard.png`, `scoring-snapshot.png`, `api-diagram.svg`

### 7.4 Routing

Add `react-router-dom` (or use Vite-based file routing) to convert App.tsx from a single-page scroll into a multi-page app with the routes above. Keep Framer Motion page transitions (`AnimatePresence` + `motion` with `layout` or `fade` between routes).

---

## 8. Implementation Notes (build on existing code)

- **Keep:** Tailwind config (colors, fonts, shadows, animations), Framer Motion patterns, Lucide icons, `section-shell`, `glass-panel`, `eyebrow`, `text-gradient` utilities.
- **Add:** `react-router-dom` for multi-page routing; optional `@react-three/fiber` for the 3D vehicle mount (phase 2).
- **File structure:** Move current App.tsx sections into `src/components/sections/`; wrap with `PageShell`; add routes in `App.tsx`.
- **Placeholder convention:** All placeholder images/videos marked with `data-placeholder="true"` and listed in `public/placeholders/PLACEHOLDERS.md` for easy bulk replacement when real assets arrive.

---

## 9. Next Steps (when user provides real assets)

1. Replace `public/placeholders/*` with real phone/laptop/tablet renders and videos.
2. Swap `src/data/siteContent.ts` copy with final labels and descriptions.
3. Wire real 3D vehicle replay into `ThreeDMount.tsx` (React Three Fiber).
4. Connect download CTA to production APK hosting URL.
5. Run `npm run build` and `npm run preview` to verify.
