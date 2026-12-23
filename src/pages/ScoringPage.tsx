import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { BrainCircuit, ShieldCheck, Fingerprint, Clock, UsersRound } from "lucide-react";
import { DeviceRender, ScreenMock } from "../components/placeholders";
import { TiltCard } from "../components/ui/TiltCard";
import { SectionTitle } from "../components/ui/SectionTitle";

export function ScoringPage() {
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
              <BrainCircuit className="h-3.5 w-3.5" />
              Explainable intelligence, not just a number
            </span>
            <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              The model scoring system,{" "}
              <span className="text-gradient">made transparent.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-mist sm:text-xl">
              Every trip result includes a confidence signal so teams know when
              to trust automation and when to review more closely.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/download" className="relative flex items-center justify-center gap-3 overflow-hidden rounded-full border border-lime/40 bg-lime/90 px-8 py-4 font-display text-lg font-bold text-slate shadow-lime transition hover:bg-lime">
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 transition duration-500 group-hover:translate-x-full group-hover:opacity-100" />
                <span className="relative z-10">Download App</span>
              </Link>
            </div>
          </motion.div>

          <motion.div className="relative">
            <div className="rounded-[32px] border border-white/15 bg-[#0a1727] p-8 shadow-glow max-w-[520px] mx-auto">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-lime shadow-[0_0_12px_rgba(155,244,159,0.7)]" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white">
                    Model output snapshot
                  </span>
                </div>
                <div className="rounded-full border border-lime/20 bg-lime/10 px-3 py-1 text-xs text-lime">
                  0.89 confidence
                </div>
              </div>
              <div className="flex items-start justify-between gap-4 mb-8">
                <div>
                  <p className="font-display text-5xl font-bold text-white">87</p>
                  <p className="mt-1 text-sm text-mist">safety score / 100</p>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-wider text-mist">
                    Risk level
                  </p>
                  <p className="font-display text-2xl font-semibold text-white">
                    Low
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  "Stable speed profile",
                  "Limited harsh braking pattern",
                  "Route behavior remained controlled",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-mist"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pipeline */}
      <section className="section-shell py-24 sm:py-28 border-t border-white/8">
        <SectionTitle
          eyebrow="Pipeline"
          title="From sensor samples to a trusted score"
          copy="The deterministic pipeline: preprocess → per-sample features → aggregate trip features → rule-based event detection → rule-based score → optional ML risk probability."
        />
        <div className="relative mt-16">
          <div className="absolute left-[8%] right-[8%] top-10 hidden h-px bg-gradient-to-r from-transparent via-sky/35 to-transparent lg:block" />
          <div className="grid gap-5 lg:grid-cols-5">
            {[
              { step: "01", title: "Sensor batches", copy: "GPS, accelerometer, gyroscope sampled in bursts." },
              { step: "02", title: "Feature extraction", copy: "Per-sample and aggregate trip features computed." },
              { step: "03", title: "Event detection", copy: "Hard braking, sharp turns, unstable motion flagged." },
              { step: "04", title: "Rule-based score", copy: "0–100 safety score with vehicle-aware tuning." },
              { step: "05", title: "ML + confidence", copy: "Risk probability blended with confidence band." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                className="glass-panel relative rounded-[28px] p-5"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: i * 0.08, duration: 0.55 }}
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-display text-2xl text-white/25">{item.step}</span>
                  <div className="grid h-11 w-11 place-items-center rounded-2xl border border-sky/20 bg-sky/10 text-sky">
                    <span className="h-5 w-5 flex items-center justify-center text-[10px] font-bold">{item.step}</span>
                  </div>
                </div>
                <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-mist">{item.copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rule-based scoring */}
      <section className="section-shell py-24 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <motion.div className="relative">
            <DeviceRender
              type="phone"
              src="/placeholders/driver-results.svg"
              alt="Score breakdown on phone"
              className="max-w-none"
            />
          </motion.div>
          <div>
            <SectionTitle
              eyebrow="Rule-based scoring"
              title="0–100, vehicle-aware, explainable"
              copy="Weights tuned per vehicle class. Every score ships with human-readable reasons and confidence."
            />
            <div className="mt-8 space-y-4">
              {[
                { title: "Deterministic formula", copy: "Same inputs always produce the same score — no black box." },
                { title: "Confidence-aware", copy: "Low-confidence results surface for human review." },
                { title: "Event-weighted", copy: "Hard braking, sharp turns, and instability reduce the score." },
                { title: "Human labels feed training", copy: "Admin Safe/Risky labels improve the model over time." },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-sky" />
                    <div>
                      <p className="font-semibold text-white">{item.title}</p>
                      <p className="mt-2 text-sm leading-6 text-mist">{item.copy}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Confidence bands */}
      <section className="section-shell py-24 sm:py-28 border-t border-white/8">
        <SectionTitle
          eyebrow="Confidence bands"
          title="Know when to trust, and when to review"
          copy="High, medium, and low confidence bands guide whether automation is trusted or a human reviews the trip."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { label: "High confidence", copy: "Trust the score. Auto-approve for routine trips.", color: "lime" },
            { label: "Medium confidence", copy: "Review recommended. Spot-check before acting.", color: "aqua" },
            { label: "Low confidence", copy: "Human review required. Do not act on automation alone.", color: "peach" },
          ].map((item, i) => {
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
                  <p className="text-xs uppercase tracking-[0.2em] text-mist mb-3">
                    {item.label}
                  </p>
                  <div className={`h-3 w-12 rounded-full bg-${item.color}/20 border border-${item.color}/40 mb-4`} />
                  <p className="text-sm leading-7 text-mist">{item.copy}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="section-shell py-24 sm:py-28 border-t border-white/8">
        <div className="glass-panel relative overflow-hidden rounded-[40px] p-8 sm:p-12 text-center">
          <div className="relative z-10">
            <span className="eyebrow">Trust the score</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Install Drive Pulse
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-lg leading-8 text-mist">
              Scores ship with confidence bands and plain-language reasons so
              every trip tells a clear safety story.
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
