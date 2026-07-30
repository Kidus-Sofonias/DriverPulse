export const navLinks = [
  { label: "Download", href: "#download" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Features", href: "#driver-features" },
  { label: "Fleet Admin", href: "#fleet-admin" },
  { label: "FAQ", href: "#faq" },
];

export const processSteps = [
  {
    step: "01",
    title: "Start Trip",
    copy: "A driver opens the app and begins a live trip session with one tap.",
  },
  {
    step: "02",
    title: "Collect Sensor Data",
    copy: "GPS, accelerometer, and gyroscope signals are sampled continuously during the drive.",
  },
  {
    step: "03",
    title: "Upload Samples",
    copy: "Buffered sensor bursts sync to the backend with status-aware upload handling.",
  },
  {
    step: "04",
    title: "AI Analysis",
    copy: "Machine learning and rule-based checks classify driving behavior and confidence.",
  },
  {
    step: "05",
    title: "Safety Score & Insights",
    copy: "Drivers and reviewers receive a score, reasons, generated events, and risk guidance.",
  },
];

export const driverFeatures = [
  {
    key: "tracking",
    title: "Real-time trip tracking",
    copy: "Live trip state, elapsed time, sample sync status, and upload health in one focused workspace.",
    detail: "Built for active driving sessions with clear progress and finalize-ready states.",
  },
  {
    key: "sensors",
    title: "Sensor collection with demo fallback",
    copy: "The app captures GPS, accelerometer, and gyroscope data and can gracefully switch into fallback demo behavior when needed.",
    detail: "Useful for onboarding, demos, and environments with limited sensor availability.",
  },
  {
    key: "score",
    title: "Score, risk, probability, confidence",
    copy: "Each completed trip surfaces a safety score, risk level, confidence band, and probability-backed decision support.",
    detail: "The result is transparent enough for both drivers and reviewers to trust.",
  },
  {
    key: "reasons",
    title: "Human-readable explanations",
    copy: "Unsafe or stable patterns are translated into plain-language reasons instead of raw model output alone.",
    detail: "That means drivers understand what changed and what to improve next.",
  },
  {
    key: "events",
    title: "Generated driving events",
    copy: "Trips can surface event-level markers such as hard braking, rapid acceleration, and sharp turns.",
    detail: "The events feed adds context around why a trip was flagged.",
  },
  {
    key: "history",
    title: "History, playback, and route review",
    copy: "Drivers can revisit finalized trips, open detailed breakdowns, and inspect route playback with map previews.",
    detail: "Every trip becomes a learning artifact, not just a single score.",
  },
  {
    key: "languages",
    title: "Built for multilingual teams",
    copy: "The product already supports English, Amharic, and Oromo to meet local drivers where they are.",
    detail: "Language is part of safety adoption, not an afterthought.",
  },
  {
    key: "review",
    title: "Review-ready summaries",
    copy: "Processed trips package reasons, events, confidence, and review data into a format that operations teams can act on fast.",
    detail: "From field teams to supervisors, everyone sees the same safety story.",
  },
];

export const trustPillars = [
  "Live backend infrastructure on Render",
  "PostgreSQL database powered by Supabase",
  "AI-supported safety scoring & event detection",
  "Role-based admin workflows for fleet teams",
];

export const testimonials = [
  {
    quote:
      "I like seeing the trip score and plain reasons after each drive. It feels clear, not confusing, and it actually helps me notice my braking habits.",
    name: "Sofonias Bezabeh",
    role: "Regular driver",
  },
  {
    quote:
      "The review side gives us one clean place to inspect flagged trips, confidence, and generated events. It's exactly what we needed.",
    name: "Meron Tadesse",
    role: "Pilot fleet reviewer",
  },
  {
    quote:
      "What stands out is the combination of live trip capture and readable AI feedback. Even in the pilot, the product feels purposeful.",
    name: "Abel Hussen",
    role: "Early product partner",
  },
];

export const plans = [
  {
    title: "Personal Driver",
    price: "For safer daily driving",
    copy:
      "Trip tracking, sensor capture, score insights, route playback, and multilingual coaching for individual drivers.",
    bullets: ["Live trip sessions", "AI safety score", "Trip history & insights", "English, Amharic, Oromo"],
    accent: "from-sky/25 to-aqua/20",
  },
  {
    title: "Fleet & Company",
    price: "For high-visibility operations",
    copy:
      "Risk dashboards, review queues, driver management, and trip-level analysis for teams who need oversight at scale.",
    bullets: [
      "Fleet metrics dashboard",
      "Flagged trip review",
      "Driver management tools",
      "Admin access is restricted and role-based",
    ],
    accent: "from-lime/20 to-peach/20",
  },
];

// App version & build info
const appVersion = "0.1.0";
const apkSizeMB = "~56 MB";
const buildDate = "2026-07-30";

export { appVersion, apkSizeMB, buildDate };

export const faqs = [
  {
    question: "How does Drive Pulse score a trip?",
    answer:
      "The platform combines machine learning predictions with rule-based scoring logic, then returns a safety score, risk level, event summary, and confidence signal.",
  },
  {
    question: "Which sensors does the app use during a drive?",
    answer:
      "The mobile app uses GPS, accelerometer, and gyroscope data in real time to understand movement quality, instability, acceleration patterns, and route behavior.",
  },
  {
    question: "Can anyone access the fleet dashboard?",
    answer:
      "No. Standard sign-up creates driver accounts. Admin capabilities only unlock for users whose backend role is already set to admin.",
  },
  {
    question: "Is the product useful for demos before field rollout?",
    answer:
      "Yes. The app supports sensor collection workflows alongside fallback demo behavior so you can present the experience even before a full rollout is complete.",
  },
  {
    question: "What infrastructure does Drive Pulse run on?",
    answer:
      "The backend is deployed on Render with a PostgreSQL database hosted by Supabase. The mobile app is distributed as an Android APK available directly from this website.",
  },
];

export const appDownloadFeatures = [
  "Real-time GPS, accelerometer & gyroscope capture",
  "AI-powered trip scoring with confidence bands",
  "Driving event detection (hard braking, sharp turns, unstable motion)",
  "Trip history, route playback & map previews",
  "English, Amharic & Oromo language support",
  "Review-ready summaries for fleet operations",
];

export const infrastructureStatus = [
  { label: "Backend", value: "Live on Render", status: "active" },
  { label: "Database", value: "Supabase PostgreSQL", status: "active" },
  { label: "APK", value: "v0.1.0 Ready", status: "active" },
  { label: "Languages", value: "EN / AM / OM", status: "active" },
];
