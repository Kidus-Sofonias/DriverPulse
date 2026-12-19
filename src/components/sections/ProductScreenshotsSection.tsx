import { motion } from "framer-motion";
import { SectionTitle } from "../ui/SectionTitle";

const screens = [
  {
    role: "DRIVER APP",
    title: "Trip results",
    description: "Review a trip score, risk level, driving events, and route details together.",
    src: "/media/trip-score-mobile.png",
    alt: "Drive Pulse dark-mode driver trip result with safety score, risk, and events",
    shape: "phone",
  },
  {
    role: "DRIVER APP",
    title: "Trip results",
    description: "Review a trip score, risk level, driving events, and route details together.",
    src: "/placeholders/driver-results.svg",
    alt: "Drive Pulse driver trip results screen with safety score, trip overview, and events",
    shape: "phone",
  },
  {
    role: "ADMIN APP",
    title: "Fleet overview",
    description: "See fleet activity and risk patterns, then focus on trips that need attention.",
    src: "/placeholders/admin-dashboard.svg",
    alt: "Drive Pulse admin dashboard with fleet summary, risk mix, and recent trips",
    shape: "wide",
  },
  {
    role: "ADMIN APP",
    title: "Review queue",
    description: "Open trips for human review and inspect scores, risk, routes, and events.",
    src: "/placeholders/admin-review.svg",
    alt: "Drive Pulse admin review queue showing trips, scores, and risk levels",
    shape: "wide",
  },
] as const;

export function ProductScreenshotsSection() {
  return (
    <section id="app-screens" className="section-shell py-24 sm:py-28">
      <SectionTitle
        eyebrow="Inside the app"
        title="One app, built around each role"
        copy="Drivers get a clear view of their trips. Admins get the fleet context and review tools to support safer decisions. These page previews follow the app’s real layouts and use sample figures."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {screens.map((screen, index) => (
          <motion.article
            key={screen.src}
            className="overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.035] p-5 sm:p-7"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: (index % 2) * 0.08, duration: 0.55 }}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-sky">{screen.role}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">{screen.title}</h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-mist">{screen.description}</p>
              </div>
              <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold tracking-wider text-mist">
                {screen.role === "DRIVER APP" ? "DRIVER" : "ADMIN"}
              </span>
            </div>
            <div className={`overflow-hidden rounded-[22px] border border-white/10 bg-[#0a1727] p-2 sm:p-3 ${screen.shape === "phone" ? "mx-auto max-w-[340px]" : ""}`}>
              <img
                src={screen.src}
                alt={screen.alt}
                className="block h-auto w-full rounded-[15px]"
                loading="lazy"
              />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
