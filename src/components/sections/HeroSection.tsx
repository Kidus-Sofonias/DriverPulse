import { motion, AnimatePresence, cubicBezier } from "framer-motion";
import { Sparkles } from "lucide-react";
import { DeviceRender } from "../placeholders/DeviceRender";

import { infrastructureStatus, trustPillars } from "../../data/siteContent";

const containerVariants = {
  hidden: {
    opacity: 1,
    clipPath: "circle(150% at 50% 50%)",
  },
  visible: {
    opacity: 0,
    clipPath: "circle(0% at 50% 50%)",
    transition: {
      duration: 1.2,
      ease: cubicBezier(0.22, 1, 0.36, 1),
      times: [0, 0.35, 0.6, 1],
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: cubicBezier(0.22, 1, 0.36, 1),
    },
  },
};

const deviceVariants = {
  hidden: { opacity: 0, scale: 0.6, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: 0.9,
      duration: 0.8,
      ease: cubicBezier(0.22, 1, 0.36, 1),
    },
  },
};

const revealOrder = ["eyebrow", "headline", "subcopy", "cta", "infra", "pillars", "stats"];

export function HeroSection() {
  return (
    <section className="section-shell relative pt-16 sm:pt-20 lg:pt-24 isolate">
      {/* Expanding reveal mask: covers screen, then shrinks from center to reveal */}
      <motion.div
        className="absolute inset-0 bg-ink z-10"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      />

      <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
        <AnimatePresence mode="wait">
          {revealOrder.map((key, i) => {
            const delay = 0.35 + i * 0.08;
            switch (key) {
              case "eyebrow":
                return (
                  <motion.div
                    key={key}
                    className="relative z-20"
                    initial={itemVariants.hidden}
                    animate={itemVariants.visible}
                    transition={{
                      delay,
                      duration: 0.55,
                      ease: cubicBezier(0.22, 1, 0.36, 1),
                    }}
                  >
                    <span className="eyebrow">
                      <Sparkles className="h-3.5 w-3.5" />
                      AI-powered road safety intelligence
                    </span>
                  </motion.div>
                );
              case "headline":
                return (
                  <motion.div
                    key={key}
                    className="relative z-20 mt-6 max-w-4xl"
                    initial={itemVariants.hidden}
                    animate={itemVariants.visible}
                    transition={{
                      delay,
                      duration: 0.55,
                      ease: cubicBezier(0.22, 1, 0.36, 1),
                    }}
                  >
                    <h1 className="font-display text-5xl font-semibold leading-[0.98] text-white sm:text-6xl lg:text-7xl">
                      Drive smarter.{" "}
                      <span className="text-gradient">Stay safer.</span>
                    </h1>
                  </motion.div>
                );
              case "subcopy":
                return (
                  <motion.div
                    key={key}
                    className="relative z-20 mt-6 max-w-2xl"
                    initial={itemVariants.hidden}
                    animate={itemVariants.visible}
                    transition={{
                      delay,
                      duration: 0.55,
                      ease: cubicBezier(0.22, 1, 0.36, 1),
                    }}
                  >
                    <p className="text-lg leading-8 text-mist sm:text-xl">
                      Drive Pulse turns live phone sensor data into trip scores,
                      risk analysis, and coaching-ready insight for drivers,
                      fleet teams, and safety partners.
                    </p>
                  </motion.div>
                );
              case "cta":
                return (
                  <motion.div
                    key={key}
                    className="relative z-20 mt-8 flex flex-wrap gap-4"
                    initial={itemVariants.hidden}
                    animate={itemVariants.visible}
                    transition={{
                      delay,
                      duration: 0.55,
                      ease: cubicBezier(0.22, 1, 0.36, 1),
                    }}
                  >
                    <a
                      href="/download"
                      className="relative flex items-center justify-center gap-3 overflow-hidden rounded-full border border-lime/40 bg-lime/90 px-8 py-4 font-display text-lg font-bold text-slate shadow-lime transition hover:bg-lime"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 transition duration-500 group-hover:translate-x-full group-hover:opacity-100" />
                      <span className="relative z-10">Download App</span>
                    </a>
                  </motion.div>
                );
              case "infra":
                return (
                  <motion.div
                    key={key}
                    className="relative z-20 mt-6 flex flex-wrap gap-3"
                    initial={itemVariants.hidden}
                    animate={itemVariants.visible}
                    transition={{
                      delay,
                      duration: 0.55,
                      ease: cubicBezier(0.22, 1, 0.36, 1),
                    }}
                  >
                    {infrastructureStatus.map((status) => (
                      <motion.div
                        key={status.label}
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-mist"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6, duration: 0.4 }}
                      >
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime shadow-[0_0_8px_rgba(155,244,159,0.7)]" />
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-wider">
                          {status.label}
                        </span>
                        <span className="text-xs text-white/60">{status.value}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                );
              case "pillars":
                return (
                  <motion.div
                    key={key}
                    className="relative z-20 mt-8 grid gap-3 sm:grid-cols-2"
                    initial={itemVariants.hidden}
                    animate={itemVariants.visible}
                    transition={{
                      delay,
                      duration: 0.55,
                      ease: cubicBezier(0.22, 1, 0.36, 1),
                    }}
                  >
                    {trustPillars.map((pillar) => (
                      <div
                        key={pillar}
                        className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                      >
                        <span className="mt-0.5 h-5 w-5 shrink-0 text-lime" />
                        <p className="text-sm leading-6 text-mist">{pillar}</p>
                      </div>
                    ))}
                  </motion.div>
                );
              case "stats":
                return (
                  <motion.div
                    key={key}
                    className="relative z-20 mt-10 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3"
                    initial={itemVariants.hidden}
                    animate={itemVariants.visible}
                    transition={{
                      delay,
                      duration: 0.55,
                      ease: cubicBezier(0.22, 1, 0.36, 1),
                    }}
                  >
                    {[
                      [
                        "Trip scores",
                        "Delivered with confidence bands and human-readable reasons",
                      ],
                      [
                        "Fleet review",
                        "Flagged trips, human labeling, driver history",
                      ],
                      ["Languages", "English, Amharic, and Oromo"],
                    ].map(([title, copy]) => (
                      <div key={title}>
                        <p className="font-display text-lg text-white">{title}</p>
                        <p className="mt-2 text-sm leading-6 text-mist">
                          {copy}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                );
              default:
                return null;
            }
          })}
        </AnimatePresence>

        <motion.div
          key="device"
          className="relative z-20"
          initial={{ opacity: 0, scale: 0.6, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            delay: 0.9,
            duration: 0.8,
            ease: cubicBezier(0.22, 1, 0.36, 1),
          }}
        >
          <DeviceRender
            type="phone"
            src="/media/trip-score-mobile.png"
            alt="Drive Pulse on phone — dark-mode trip result"
          />
        </motion.div>
      </div>
    </section>
  );
}
