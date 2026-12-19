import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { CinematicPhone } from "../components/marketing/DeviceShowcase";
import { AppMediaSection } from "../components/marketing/AppMediaSection";
import { TiltCard } from "../components/ui/TiltCard";

type PageKind = "system" | "driver" | "fleet" | "scoring" | "partner";

const content = {
  system: {
    no: "01 / THE SYSTEM", title: <>A TRIP.<br /><i>DECODED.</i></>, lead: "Drive Pulse turns phone sensor signals into clear trip feedback. Here’s the full path, from the first movement to a human-reviewed result.",
    cards: [
      ["01", "CAPTURE", "The app samples GPS, accelerometer, and gyroscope signals during a trip."],
      ["02", "BUFFER", "Sensor batches queue on device and sync when the connection allows."],
      ["03", "PROCESS", "The backend preprocesses signals and derives trip-level features."],
      ["04", "DETECT", "Rules identify driving events with confidence, severity, and deduplication."],
      ["05", "SCORE", "A 0–100 score is paired with risk, confidence, and plain-language reasons."],
      ["06", "LEARN", "Reviewers can label trips. Those human labels inform model evaluation."],
    ],
    image: "/media/trip-score-mobile.png", imageAlt: "Actual Drive Pulse mobile trip result screenshot", action: "/scoring", actionLabel: "HOW SCORING WORKS",
  },
  driver: {
    no: "02 / DRIVER EXPERIENCE", title: <>YOUR DRIVE.<br /><i>IN FOCUS.</i></>, lead: "A focused trip companion. Start monitoring, keep an eye on sync status, and review what the trip data means after you stop.",
    cards: [
      ["01", "START", "Begin a trip from the dashboard and choose a vehicle profile during setup."],
      ["02", "MONITOR", "See trip state, elapsed time, queued samples, and upload health."],
      ["03", "SYNC", "A durable on-device queue helps preserve samples through weak connections."],
      ["04", "REVIEW", "Open trip history to revisit scores, event details, and route previews."],
    ],
    image: "/media/trip-score-mobile.png", imageAlt: "Actual Drive Pulse mobile trip result screenshot", action: "/download", actionLabel: "GET THE DRIVER APP",
  },
  fleet: {
    no: "03 / FLEET OPERATIONS", title: <>THE FLEET.<br /><i>IN CONTEXT.</i></>, lead: "An admin workspace for live monitoring, trip review, driver history, and organization-level oversight.",
    cards: [
      ["01", "MONITOR", "See active trips, latest speeds, sample counts, live scores, and connection state."],
      ["02", "PRIORITIZE", "Review queues and risk summaries help teams decide where to look first."],
      ["03", "INVESTIGATE", "Open trip details to inspect score, route, sensor context, and generated events."],
      ["04", "IMPROVE", "Human review labels add context for the team and the measured ML workflow."],
    ],
    image: "/media/admin-dashboard.png", imageAlt: "Actual Drive Pulse fleet administrator dashboard screenshot", action: "/partner", actionLabel: "CONNECT A FLEET",
  },
  scoring: {
    no: "04 / SCORING", title: <>A SCORE.<br /><i>WITH REASONS.</i></>, lead: "A 0–100 safety score starts with deterministic rules. Optional machine learning can add a calibrated risk probability when its confidence is useful.",
    cards: [
      ["A", "RULES FIRST", "Event detection and score adjustments follow the documented rule pipeline."],
      ["B", "RISK CONTEXT", "Risk level groups a score into a clear band for drivers and reviewers."],
      ["C", "CONFIDENCE", "Confidence communicates how much support the available trip data provides."],
      ["D", "HUMAN REVIEW", "Admins can add a Safe or Risky label, keeping review in the loop."],
    ],
    image: "/media/trip-score-mobile.png", imageAlt: "Actual Drive Pulse trip score and explanation screenshot", action: "/system", actionLabel: "SEE THE FULL PIPELINE",
  },
  partner: {
    no: "05 / PARTNER API", title: <>YOUR USERS.<br /><i>YOUR BOUNDARY.</i></>, lead: "Connect an existing fleet system without moving driver passwords. A server-side key lets your service share compact trip summaries into an organization-scoped workspace.",
    cards: [
      ["01", "KEEP LOGIN", "Your company keeps its own driver identities, passwords, and sign-in flow."],
      ["02", "SCOPE ACCESS", "Each API key maps requests to an organization boundary."],
      ["03", "SEND SUMMARY", "Share trip IDs and analyzed results without migrating driver passwords."],
      ["04", "REVIEW RESULTS", "Use fleet views and trip reviews to inspect activity after ingestion."],
    ],
    image: "/media/admin-dashboard-analytics.png", imageAlt: "Actual Drive Pulse organization dashboard screenshot", action: "/download", actionLabel: "GET THE APP",
  },
  } satisfies Record<PageKind, { no: string; title: ReactNode; lead: string; cards: string[][]; image: string; imageAlt: string; action: string; actionLabel: string }>;

const details: Record<PageKind, { media: "phone" | "screen"; mediaTitle: string; detailTitle: string; detailCopy: string }> = {
  system: { media: "phone", mediaTitle: "TRIP RESULT / DRIVER VIEW", detailTitle: "FROM RAW SIGNAL TO HUMAN CONTEXT", detailCopy: "The same processed trip can inform the driver’s history and the admin review flow. Every stage keeps the result explainable." },
  driver: { media: "phone", mediaTitle: "DRIVER APP / TRIP RESULT", detailTitle: "A SCORE WITH A CLEAR STORY", detailCopy: "The trip result brings risk, confidence, detected events, and a route into one screen the driver can review." },
  fleet: { media: "screen", mediaTitle: "FLEET ADMIN / DASHBOARD", detailTitle: "FLEET VISIBILITY, READY FOR A WIDE SCREEN", detailCopy: "The admin interface adapts to larger screens so teams can scan fleet summaries, review status, and recent activity in one workspace." },
  scoring: { media: "phone", mediaTitle: "SCORE / RISK / REASONS", detailTitle: "EXPLAIN THE RESULT, NOT JUST THE NUMBER", detailCopy: "Scores are paired with risk levels, confidence context, detected events, and human-readable reasons." },
  partner: { media: "screen", mediaTitle: "ORGANIZATION / FLEET VIEW", detailTitle: "CONNECT WITHOUT A PASSWORD MIGRATION", detailCopy: "A company-side service sends data with its API key. The platform scopes it to that organization." },
};

export function ProductPage({ kind }: { kind: PageKind }) {
  const page = content[kind];
  const detail = details[kind];
  return (
    <main className="detail-page">
      <section className="detail-hero">
        <div className="detail-hero-top"><span>{page.no}</span><span>DRIVE PULSE / PRODUCT GUIDE</span><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span></div>
        <div className="detail-hero-grid"><div className="detail-title-wrap"><h1>{page.title}</h1><p>{page.lead}</p><Link to={page.action} className="detail-action">{page.actionLabel} <ArrowUpRight size={16} /></Link></div>
          <div className="detail-hero-media">{detail.media === "phone" ? <CinematicPhone src={page.image} alt={page.imageAlt} label={detail.mediaTitle} /> : <div className="product-screen"><span>{detail.mediaTitle}</span><img src={page.image} alt={page.imageAlt} /></div>}</div>
        </div>
      </section>
      <section className="detail-flow"><div className="detail-section-head"><span>[ THE WORKFLOW ]</span><h2>{kind === "system" ? "ONE PIPELINE. CLEAR STAGES." : kind === "scoring" ? "WHAT SITS INSIDE A RESULT." : "THE PRODUCT, STEP BY STEP."}</h2></div>
        <div className={`detail-cards ${kind === "system" ? "detail-cards-six" : ""}`}>{page.cards.map(([n,title,copy])=><TiltCard key={n} role="article" reveal className="detail-card" contentClassName="detail-card-content"><span>{n}</span><h3>{title}</h3><p>{copy}</p><div><Check size={14}/><small>DRIVE PULSE / {n}</small></div></TiltCard>)}</div>
      </section>
      <section className="detail-focus"><div className="detail-focus-copy"><span>[ {detail.mediaTitle} ]</span><h2>{detail.detailTitle}</h2><p>{detail.detailCopy}</p><Link to={page.action}>{page.actionLabel}<ArrowRight size={16}/></Link></div>
        <div className="detail-focus-media">{detail.media === "phone" ? <CinematicPhone src={page.image} alt={page.imageAlt} label={detail.mediaTitle} /> : <div className="product-screen"><span>{detail.mediaTitle}</span><img src={page.image} alt={page.imageAlt} /></div>}</div>
      </section>
      {kind === "fleet" ? <AppMediaSection /> : null}
      <div className="detail-next"><span>KEEP EXPLORING</span><Link to={kind === "system" ? "/scoring" : kind === "driver" ? "/system" : kind === "fleet" ? "/partner" : "/download"}>{kind === "system" ? "SCORING DETAILS" : kind === "driver" ? "HOW IT WORKS" : kind === "fleet" ? "PARTNER CONNECTIONS" : "GET DRIVE PULSE"}<ArrowUpRight size={16}/></Link></div>
    </main>
  );
}
