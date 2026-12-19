import {
  Activity,
  BrainCircuit,
  CarFront,
  CheckCircle2,
  CloudUpload,
  Compass,
  Download,
  Database,
  Fingerprint,
  Github,
  Globe2,
  Languages,
  LayoutDashboard,
  KeyRound,
  Linkedin,
  Mail,
  Menu,
  Network,
  Play,
  Radar,
  ShieldCheck,
  Sparkles,
  TimerReset,
  UsersRound,
  Waves,
  X,
} from "lucide-react";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "System", href: "/system" },
  { label: "Driver", href: "/driver" },
  { label: "Fleet admin", href: "/admin" },
  { label: "Scoring", href: "/scoring" },
  { label: "Partner", href: "/partner" },
  { label: "FAQ", href: "/faq" },
  { label: "Privacy", href: "/privacy" },
  { label: "Download", href: "/download" },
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
    title: "Real sensor collection",
    copy: "The app captures GPS, accelerometer, and gyroscope data directly from the device.",
    detail: "Uses real GPS, accelerometer, and gyroscope input.",
  },
  {
    key: "score",
    title: "Score, risk, probability, confidence",
    copy: "Each completed trip surfaces a safety score, risk level, confidence band, and probability-backed decision support.",
    detail:
      "The result is transparent enough for both drivers and reviewers to trust.",
  },
  {
    key: "reasons",
    title: "Human-readable explanations",
    copy: "Unsafe or stable patterns are translated into plain-language reasons instead of raw model output alone.",
    detail:
      "That means drivers understand what changed and what to improve next.",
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
    detail:
      "From field teams to supervisors, everyone sees the same safety story.",
  },
];

export const trustPillars = [
  "Live backend infrastructure on Render",
  "PostgreSQL database powered by Supabase",
  "AI-supported safety scoring & event detection",
  "Role-based admin workflows for fleet teams",
  "Company integrations without moving driver databases",
];

export const partnerFeatures = [
  {
    title: "Keep the system you already have",
    copy: "Companies keep their own users, passwords, login flow, and operational database. A small server-side adapter sends trip summaries when a trip is ready.",
  },
  {
    title: "One key, one company boundary",
    copy: "Platform admins issue a revocable API key. Every request is scoped to that organization, so one fleet never sees another fleet's drivers or trips.",
  },
  {
    title: "Useful results, minimal storage",
    copy: "The integration can share external driver and trip IDs, scores, risk, confidence, and model versions without importing raw sensor streams by default.",
  },
  {
    title: "A network view for your operations team",
    copy: "Our platform admin can search every connected company, filter active organizations, sort by drivers or trips, and see fleet totals from one control surface.",
  },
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
    copy: "Trip tracking, sensor capture, score insights, route playback, and multilingual coaching for individual drivers.",
    bullets: [
      "Live trip sessions",
      "AI safety score",
      "Trip history & insights",
      "English, Amharic, Oromo",
    ],
    accent: "from-sky/25 to-aqua/20",
  },
  {
    title: "Fleet & Company",
    price: "For high-visibility operations",
    copy: "Risk dashboards, review queues, driver management, and trip-level analysis for teams who need oversight at scale.",
    bullets: [
      "Fleet metrics dashboard",
      "Flagged trip review",
      "Driver management tools",
      "Admin access is restricted and role-based",
    ],
    accent: "from-lime/20 to-peach/20",
  },
  {
    title: "Partner API",
    price: "For teams with an existing system",
    copy: "Connect your current driver and trip platform to Drive Pulse with an API key and compact trip summaries.",
    bullets: [
      "No driver password migration",
      "Organization-scoped API access",
      "Idempotent trip-summary ingestion",
      "Model-versioned safety results",
    ],
    accent: "from-aqua/20 to-sky/20",
  },
];

// App version & build info
const appVersion = "0.2.0";
const apkSizeMB = "61.4 MiB";
const buildDate = "2026-12-19";

export { appVersion, apkSizeMB, buildDate };

export const featureIcons = {
  tracking: TimerReset,
  sensors: Radar,
  score: ShieldCheck,
  reasons: Fingerprint,
  events: Activity,
  history: Compass,
  languages: Languages,
  review: LayoutDashboard,
} as const;

export const stats = [
  {
    value: 50,
    suffix: "+",
    label: "Trips captured and scored in the system",
    decimals: 0,
  },
  {
    value: 6,
    suffix: "",
    label: "Active driver accounts using the mobile app",
    decimals: 0,
  },
  {
    value: 144000,
    suffix: "+",
    label: "Sensor samples collected from live trips",
    decimals: 0,
  },
  {
    value: 3,
    suffix: "",
    label: "Driving event types detected (braking, turning, unstable)",
    decimals: 0,
  },
];

export const technologyCards = [
  {
    title: "ML + rule-based scoring",
    copy: "The platform balances predictive modeling with rule logic so safety output stays both intelligent and explainable.",
  },
  {
    title: "Confidence-aware decisions",
    copy: "Every trip result includes a confidence signal so teams know when to trust automation and when to review more closely.",
  },
  {
    title: "Event detection that tells the story",
    copy: "Hard braking, turning, unstable motion, and route context turn raw sensor streams into operationally useful insight.",
  },
];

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
    question: "Is the product useful before field rollout?",
    answer:
      "Yes. The live product flow can be demonstrated with real or staged field sessions.",
  },
  {
    question: "What infrastructure does Drive Pulse run on?",
    answer:
      "The backend is deployed on Render with a PostgreSQL database hosted by Supabase. The mobile app is distributed as an Android APK available directly from this website.",
  },
  {
    question: "Can a company integrate without replacing its driver system?",
    answer:
      "Yes. A company keeps its own driver accounts and passwords, then uses a server-side API key to send compact trip summaries. External driver and trip IDs remain stable on their side, so the integration does not depend on our internal database structure.",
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
  { label: "APK", value: "v0.2.0 Ready", status: "active" },
  { label: "Languages", value: "EN / AM / OM", status: "active" },
];
