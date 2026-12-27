import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const captures = [
  { group: "DRIVER / TRIP RESULT", title: "A trip score with context", src: "/media/trip-score-mobile.png", alt: "Actual dark-mode Drive Pulse mobile result screen with score, risk, confidence, and generated events", shape: "portrait" },
  { group: "FLEET ADMIN / OVERVIEW", title: "Live fleet command", src: "/media/admin-dashboard.png", alt: "Actual dark-mode Drive Pulse fleet dashboard screenshot", shape: "wide" },
  { group: "FLEET ADMIN / DIRECTORY", title: "Driver history at a glance", src: "/media/admin-driver-directory.png", alt: "Actual dark-mode Drive Pulse driver directory screenshot with account details masked", shape: "wide" },
  { group: "FLEET ADMIN / ROUTE REVIEW", title: "The score, events, and route", src: "/media/trip-result-route-map.png", alt: "Actual dark-mode Drive Pulse trip review screen with route map and account details masked", shape: "wide" },
  { group: "FLEET ADMIN / TRIP DETAIL", title: "A closer look at a result", src: "/media/admin-trip-detail.png", alt: "Actual dark-mode Drive Pulse trip detail screenshot with account details masked", shape: "wide" },
  { group: "FLEET ADMIN / ANALYTICS", title: "Patterns across the fleet", src: "/media/admin-dashboard-analytics.png", alt: "Actual dark-mode Drive Pulse fleet analytics screenshot with account details masked", shape: "wide" },
];

export function AppMediaSection() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const capture = captures[active];
  const change = (step: number) => setActive((index) => (index + step + captures.length) % captures.length);

  return (
    <section className="app-media-section" aria-labelledby="app-media-title">
      <div className="app-media-heading">
        <div><span>[ REAL APP CAPTURES / DARK MODE ]</span><h2 id="app-media-title">SEE THE<br /><i>WORKFLOW.</i></h2></div>
        <p>Real screens from the driver app and fleet workspace. Sample account details are masked.</p>
      </div>
      <div className="capture-carousel" aria-roledescription="carousel" aria-label="Drive Pulse app screenshots">
          <div className={"capture-stage capture-stage-" + capture.shape}>
          <div className="capture-window-bar"><span className="window-dots"><i/><i/><i/></span><span>{capture.group}</span><span>DRIVE PULSE</span></div>
          <div className="capture-stage-index" aria-live="polite"><span>SCREEN {String(active + 1).padStart(2, "0")}</span><span>{String(captures.length).padStart(2, "0")} SCREENS</span></div>
          <AnimatePresence mode="wait">
            <motion.img key={capture.src} src={capture.src} alt={capture.alt} className={"capture-slide capture-slide-" + capture.shape} initial={{ opacity: 0, x: reduceMotion ? 0 : 34, scale: .985 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: reduceMotion ? 0 : -28 }} transition={{ duration: reduceMotion ? .01 : .42, ease: [.22, 1, .36, 1] }} />
          </AnimatePresence>
          <button className="capture-arrow capture-arrow-left" onClick={() => change(-1)} aria-label="Previous screenshot"><ArrowLeft /></button>
          <button className="capture-arrow capture-arrow-right" onClick={() => change(1)} aria-label="Next screenshot"><ArrowRight /></button>
          <div className="capture-stage-meta"><span>{capture.group}</span><b>{capture.title}</b></div>
        </div>
        <div className="capture-carousel-footer"><p>EXPLORE THE INTERFACE <span>—</span> {String(active + 1).padStart(2, "0")} / {String(captures.length).padStart(2, "0")}</p><div className="capture-tabs" role="tablist" aria-label="Choose a product screen">{captures.map((item, index) => <button key={item.src} type="button" role="tab" aria-label={item.title} aria-selected={active === index} className={active === index ? "active" : ""} onClick={() => setActive(index)}><span>0{index + 1}</span>{item.title}</button>)}</div></div>
      </div>
    </section>
  );
}
