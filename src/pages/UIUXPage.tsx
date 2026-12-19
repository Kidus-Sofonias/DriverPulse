import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  TimerReset,
  Radar,
  ShieldCheck,
  Fingerprint,
  Activity,
  Compass,
  Languages,
  LayoutDashboard,
  Play,
} from "lucide-react";
import { DeviceRender, ScreenMock } from "../components/placeholders";
import { TiltCard } from "../components/ui/TiltCard";
import { SectionTitle } from "../components/ui/SectionTitle";
import { MagneticButton } from "../components/ui/MagneticButton";

const featureIcons: Record<string, any> = {
  tracking: TimerReset,
  sensors: Radar,
  score: ShieldCheck,
  reasons: Fingerprint,
  events: Activity,
  history: Compass,
  languages: Languages,
  review: LayoutDashboard,
};

export function UIUXPage() {
  const location = useLocation();

  return (
    <div className="relative overflow-hidden min-h-screen bg-ink">
      {/* Hero */}
      <section className="section-shell relative pt-20 sm:pt-28 lg:pt-32 pb-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">
              <Play className="h-3.5 w-3.5" />
              Designed for the driver, built for the road
            </span>
            <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              The driver experience,{" "}
              <span className="text-gradient">by design.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-mist sm:text-xl">
              Every surface makes sensor-rich safety data feel approachable,
              actionable, and trustworthy — from the first trip to the final
              score.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/download" className="relative flex items-center justify-center gap-3 overflow-hidden rounded-full border border-lime/40 bg-lime/90 px-8 py-4 font-display text-lg font-bold text-slate shadow-lime transition hover:bg-lime">
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 transition duration-500 group-hover:translate-x-full group-hover:opacity-100" />
                <span className="relative z-10">Download App</span>
              </Link>
            </div>
          </motion.div>

          <motion.div className="relative">
            <DeviceRender
              type="phone"
              src="/media/trip-score-mobile.png"
              alt="Drive Pulse on phone — driver trip screen"
              className="max-w-none"
            />
          </motion.div>
        </div>
      </section>

      {/* Onboarding */}
      <section className="section-shell py-24 sm:py-28 border-t border-white/8">
        <SectionTitle
          eyebrow="Onboarding"
          title="Get started in three languages"
          copy="Drive Pulse welcomes drivers in English, Amharic, and Oromo — language is part of safety adoption, not an afterthought."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Languages,
              title: "Language choice",
              copy: "Select EN, AM, or OM at setup. Every screen translates.",
            },
            {
              icon: ShieldCheck,
              title: "Sensor permissions",
              copy: "Grant GPS, accelerometer, and gyroscope access to begin capture.",
            },
            {
              icon: Play,
              title: "Start your first trip",
              copy: "One tap begins a live sensor session.",
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <TiltCard className="p-6" glow="rgba(125, 211, 252, 0.2)">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-sky mb-6">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-7 text-mist">{item.copy}</p>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Live Trip */}
      <section className="section-shell py-24 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <SectionTitle
              eyebrow="Live Trip"
              title="Capture, sync, and score in real time"
              copy="A focused workspace shows trip state, elapsed time, sample sync status, and upload health at a glance."
            />
            <div className="mt-8 space-y-4">
              {[
                { label: "Elapsed time", value: "00:00:32", icon: TimerReset },
                { label: "Samples uploaded", value: "1,240", icon: Radar },
                { label: "Sync status", value: "Sensor data", icon: ShieldCheck },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                  >
                    <div className="rounded-[22px] border border-sky/20 bg-[#17304a] p-4">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-mist">
                        {item.label}
                      </p>
                      <p className="mt-3 font-display text-[1.25rem] leading-tight text-white">
                        {item.value}
                      </p>
                      <div className="mt-3 h-1 w-full bg-white/5 rounded-full" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
          <motion.div className="relative">
            <DeviceRender
              type="phone"
              src="/placeholders/driver-results.svg"
              alt="Live trip monitor on phone"
              className="max-w-none"
            />
          </motion.div>
        </div>
      </section>

      {/* Score & Reasons */}
      <section className="section-shell py-24 sm:py-28 border-t border-white/8">
        <SectionTitle
          eyebrow="Score & Reasons"
          title="A number you can actually trust"
          copy="Each trip surfaces a safety score, risk level, confidence band, and plain-language reasons — not raw model output alone."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Safety score", value: "87", suffix: "/100", color: "lime" },
            { label: "Risk level", value: "Low", suffix: "", color: "aqua" },
            { label: "Confidence", value: "High", suffix: "", color: "sky" },
            { label: "Events", value: "2", suffix: "", color: "peach" },
          ].map((item, i) => {
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-mist">
                    {item.label}
                  </p>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-display text-3xl font-semibold text-white">
                      {item.value}
                    </span>
                    <span className="text-sm text-mist">{item.suffix}</span>
                  </div>
                  <p className="mt-2 text-[11px] uppercase tracking-wider text-mist">
                    {item.color}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <ScreenMock
            title="Human-readable reasons"
            subtitle="Unsafe patterns translated into plain language"
            accent="aqua"
          />
          <ScreenMock
            title="Event timeline"
            subtitle="Hard braking, sharp turns, unstable motion"
            accent="peach"
          />
        </div>
      </section>

      {/* History & Playback */}
      <section className="section-shell py-24 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <motion.div className="relative">
            <DeviceRender
              type="tablet"
              src="/placeholders/driver-results.svg"
              alt="Route playback on tablet"
              className="max-w-none"
            />
          </motion.div>
          <div>
            <SectionTitle
              eyebrow="History & Playback"
              title="Every trip becomes a learning artifact"
              copy="Revisit finalized trips, open detailed breakdowns, and inspect route playback with map previews."
            />
            <div className="mt-8 space-y-4">
              {[
                "Trip history with scores and risk bands",
                "Route playback synchronized to sensor events",
                "Review-ready summaries for fleet operations",
              ].map((line, i) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <span className="mt-0.5 h-5 w-5 shrink-0 text-lime" />
                    <p className="text-sm leading-6 text-mist">{line}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-shell py-24 sm:py-28 border-t border-white/8">
        <div className="glass-panel relative overflow-hidden rounded-[40px] p-8 sm:p-12 text-center">
          <div className="relative z-10">
            <span className="eyebrow">Ready to drive safer?</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Install Drive Pulse today
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-lg leading-8 text-mist">
              The Android APK is ready for sideloading. Start capturing trips
              and receiving scores in minutes.
            </p>
            <div className="mt-10">
              <Link to="/download" className="relative flex items-center justify-center gap-3 overflow-hidden rounded-full border border-lime/40 bg-lime/90 px-10 py-5 font-display text-xl font-bold text-slate shadow-lime transition hover:bg-lime">
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 transition duration-500 group-hover:translate-x-full group-hover:opacity-100" />
                <span className="relative z-10">Download APK</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
