import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function PageShell() {
  const [revealed, setRevealed] = useState(false);
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative min-h-screen bg-ink">
      {!revealed && !reduceMotion ? <motion.div className="brand-reveal" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: .54, duration: .2 }} onAnimationComplete={() => setRevealed(true)} aria-hidden="true">
        <motion.span className="brand-reveal-mark" initial={{ scale: .72 }} animate={{ scale: 48 }} transition={{ duration: .68, ease: [.76, 0, .24, 1] }} />
        <motion.b initial={{ opacity: 1, scale: 1 }} animate={{ opacity: 0, scale: .86 }} transition={{ duration: .25, delay: .27 }}>DP<span>↗</span></motion.b>
      </motion.div> : null}
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <div id="main-content" className="relative" tabIndex={-1}>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
