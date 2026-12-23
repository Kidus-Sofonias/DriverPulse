import { motion } from "framer-motion";

const captures = [
  {
    group: "DRIVER / TRIP RESULT",
    title: "A trip score with context",
    src: "/media/trip-score-mobile.png",
    alt: "Actual dark-mode Drive Pulse mobile result screen with score, risk, confidence, and generated events",
    shape: "portrait",
  },
  {
    group: "FLEET ADMIN / OVERVIEW",
    title: "Live fleet command",
    src: "/media/admin-dashboard.png",
    alt: "Actual dark-mode Drive Pulse fleet dashboard screenshot",
    shape: "wide",
  },
  {
    group: "FLEET ADMIN / DIRECTORY",
    title: "Driver history at a glance",
    src: "/media/admin-driver-directory.png",
    alt: "Actual dark-mode Drive Pulse driver directory screenshot with account details masked",
    shape: "wide",
  },
  {
    group: "FLEET ADMIN / ROUTE REVIEW",
    title: "The score, events, and route",
    src: "/media/trip-result-route-map.png",
    alt: "Actual dark-mode Drive Pulse trip review screen with route map and account details masked",
    shape: "wide",
  },
  {
    group: "FLEET ADMIN / TRIP DETAIL",
    title: "A closer look at a result",
    src: "/media/admin-trip-detail.png",
    alt: "Actual dark-mode Drive Pulse trip detail screenshot with account details masked",
    shape: "wide",
  },
  {
    group: "FLEET ADMIN / ANALYTICS",
    title: "Patterns across the fleet",
    src: "/media/admin-dashboard-analytics.png",
    alt: "Actual dark-mode Drive Pulse fleet analytics screenshot with account details masked",
    shape: "wide",
  },
] as const;

export function AppMediaSection() {
  return (
    <section className="app-media-section" aria-labelledby="app-media-title">
      <div className="app-media-heading">
        <div>
          <span>[ REAL APP CAPTURES / DARK MODE ]</span>
          <h2 id="app-media-title">
            SEE THE
            <br />
            <i>WORKFLOW.</i>
          </h2>
        </div>
        <p>Real screens from the driver app and fleet workspace. Sample account details are masked.</p>
      </div>

      <div className="capture-gallery" aria-label="Drive Pulse app screenshots">
        {captures.map((capture, index) => (
          <motion.article
            key={capture.src}
            className="capture-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: (index % 3) * 0.06, duration: 0.45 }}
          >
            <div className={`capture-card-screen capture-card-screen-${capture.shape}`}>
              <img src={capture.src} alt={capture.alt} loading="lazy" />
            </div>
            <div className="capture-card-info">
              <p>{capture.group}</p>
              <h3>{capture.title}</h3>
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
