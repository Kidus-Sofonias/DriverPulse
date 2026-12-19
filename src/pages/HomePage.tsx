import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Activity, ArrowDown, ArrowRight, ArrowUpRight, Check, Gauge, Globe2, Route, Shield, Smartphone, Waves } from "lucide-react";
import { AppMediaSection } from "../components/marketing/AppMediaSection";

const flow = [
  { n: "01", title: "SENSE", text: "Phone GPS, accelerometer, and gyroscope capture the shape of a trip.", Icon: Smartphone, color: "acid" },
  { n: "02", title: "UNDERSTAND", text: "Rules and optional machine learning turn signals into events, risk, and a score.", Icon: Activity, color: "blue" },
  { n: "03", title: "IMPROVE", text: "Drivers learn from clear feedback. Teams review the patterns that matter.", Icon: Shield, color: "paper" },
];

export function HomePage() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="brutal-home" id="top">
      <motion.section layout className={`hero-stage ${expanded ? "hero-expanded" : ""}`}>
        <div className="hero-rail"><span><i /> ROAD SIGNAL / SYSTEM ONLINE</span><span>ADDIS ABABA · 09°01′N 38°45′E</span><span>DP—01</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <motion.p className="hero-kicker" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 }}>MOBILE SAFETY INTELLIGENCE <span>EST. FOR EVERY JOURNEY</span></motion.p>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
              DRIVE<br /><span className="shimmer-text">WITH</span> <em>INSIGHT.</em>
            </motion.h1>
            <motion.div className="hero-intro" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <span className="intro-bar" />
              <p>Drive Pulse turns the sensors in your phone into a clearer picture of every trip—for drivers, fleets, and the people who keep them moving.</p>
            </motion.div>
            <motion.div className="hero-buttons" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}>
              <Link to="/download" className="button-acid">DOWNLOAD THE APP <ArrowUpRight size={18} /></Link>
              <a href="#system" className="button-text">EXPLORE THE SYSTEM <ArrowDown size={15} /></a>
            </motion.div>
            <div className="hero-index"><span>01</span><div /><span>04</span><small>BUILT FOR THE ROAD AHEAD</small></div>
          </div>

          <motion.div className={`hero-visual organic-shimmer ${expanded ? "visual-expanded" : ""}`} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <div className="visual-grid" />
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="visual-crosshair crosshair-one">N</div><div className="visual-crosshair crosshair-two">E</div>
            <div className="visual-coordinate">GPS / IMU<br /><b>LIVE TRIP SIGNAL</b></div>
            <div className="visual-stamp">SAFER<br />MILES<br /><span>↗</span></div>
            <motion.div className="hero-screen" layout animate={{ y: expanded ? -4 : 0 }} transition={{ duration: 0.55 }}>
              <img src="/media/trip-score-mobile.png" alt="Drive Pulse dark-mode driver trip result screenshot" />
            </motion.div>
          <div className="visual-caption"><span>DRIVE PULSE / DRIVER APP</span><span>TRIP RESULT</span></div>
          </motion.div>
        </div>
        <div className="hero-bottom-bar">
          <div className="hero-bottom-label"><Waves size={15} /> A SMALL SIGNAL CAN CHANGE THE WHOLE JOURNEY</div>
          <button onClick={() => setExpanded((value) => !value)} aria-expanded={expanded} className="expand-control"><span>{expanded ? "CLOSE EXPERIENCE" : "EXPAND EXPERIENCE"}</span><span className="expand-icon">{expanded ? "−" : "+"}</span></button>
        </div>
        <AnimatePresence>
          {expanded && <motion.div className="hero-expanded-strip" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            <div><span>01 / CAPTURE</span><b>GPS + MOTION</b><small>Already in the phone.</small></div>
            <div><span>02 / ANALYZE</span><b>EVENTS + SCORE</b><small>Explainable trip feedback.</small></div>
            <div><span>03 / ACT</span><b>DRIVER + FLEET</b><small>One system. Two clear views.</small></div>
            <a href="#screens">SEE THE APP <ArrowRight size={15} /></a>
          </motion.div>}
        </AnimatePresence>
      </motion.section>

      <div className="signal-ticker" aria-label="Product capabilities"><div className="ticker-track">{Array.from({ length: 2 }, (_, copy) => <span key={copy}>PHONE SENSORS <b>✳</b> DRIVER FEEDBACK <b>✳</b> FLEET OVERSIGHT <b>✳</b> ENGLISH · AMHARIC · OROMO <b>✳</b> EVERY TRIP, UNDERSTOOD <b>✳</b></span>)}</div></div>

      <section id="system" className="system-section">
        <div className="section-topline"><span>THE DRIVE PULSE LOOP</span><span>FROM RAW SIGNAL TO BETTER HABITS <ArrowDown size={14} /></span></div>
        <div className="system-heading"><p className="section-index">[ 01—03 ]</p><h2>THE ROAD<br />IS <span>DATA.</span></h2><p className="system-lede">A trip is more than a line on a map. It’s a stream of small signals that can tell a useful, human story.</p></div>
        <div className="flow-grid">
          {flow.map(({ n, title, text, Icon, color }, index) => <motion.article key={n} className={`flow-card flow-${color}`} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ delay: index * 0.11, duration: 0.6 }}>
            <div className="flow-card-top"><span>{n} / 03</span><Icon size={24} strokeWidth={1.7} /></div><h3>{title}</h3><p>{text}</p><div className="flow-card-bottom"><span>{index === 0 ? "GPS / ACCEL / GYRO" : index === 1 ? "RULES + OPTIONAL ML" : "CLARITY OVER NOISE"}</span><ArrowUpRight size={16} /></div>
          </motion.article>)}
        </div>
      </section>

      <div id="screens"><AppMediaSection /></div>

      <section id="fleet" className="fleet-section fleet-link-section"><div><p className="section-index">[ OPERATIONS / 02 ]</p><h2>SEE THE<br /><span>WHOLE</span><br />FLEET.</h2><p>Give teams a shared view of driver performance, review queues, trip details, and risk.</p><a href="/admin" className="section-link">EXPLORE FLEET TOOLS <ArrowUpRight size={16} /></a></div></section>

      <section id="partners" className="partner-section">
        <div className="partner-orbit" aria-hidden="true"><div className="orbit-ring ring-a" /><div className="orbit-ring ring-b" /><div className="orbit-center"><Globe2 size={34} /><span>DP / API</span></div><span className="orbit-tag tag-one">YOUR DRIVER IDs</span><span className="orbit-tag tag-two">YOUR LOGIN</span><span className="orbit-tag tag-three">TRIP INSIGHTS</span></div>
        <div className="partner-copy"><p className="section-index">[ CONNECTED FLEETS / 03 ]</p><h2>YOUR SYSTEM.<br /><span>MORE SIGNAL.</span></h2><p>Companies can keep their existing driver accounts and send compact trip summaries through a server-side API key. Organization boundaries keep each fleet’s data scoped.</p><a href="/partner" className="section-link">EXPLORE PARTNER API <ArrowUpRight size={16} /></a><div className="partner-points"><span><Check size={14} /> KEEP YOUR DRIVER LOGINS</span><span><Check size={14} /> ORGANIZATION-SCOPED DATA</span><span><Check size={14} /> COMPACT TRIP SUMMARIES</span></div></div>
      </section>

      <section id="download" className="final-section">
        <div className="final-left"><p className="section-index">[ START WITH ONE TRIP ]</p><h2>MAKE EVERY<br />MILE <span>MEAN</span><br />SOMETHING.</h2></div>
        <div className="final-right"><p>Capture a trip. See the signals. Find a clearer way forward.</p><Link to="/download" className="button-acid button-large">GET DRIVE PULSE <ArrowUpRight size={21} /></Link><div className="final-meta"><span><Route size={15} /> TRIP HISTORY + ROUTE REVIEW</span><span><Gauge size={15} /> EXPLAINABLE SAFETY SCORES</span><span><Globe2 size={15} /> EN · AM · OM</span></div></div>
        <div className="final-watermark">DP—</div>
      </section>
    </div>
  );
}
