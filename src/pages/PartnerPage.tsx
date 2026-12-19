import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { KeyRound, Network, Database, LayoutDashboard, Mail } from "lucide-react";
import { DeviceRender, ScreenMock } from "../components/placeholders";
import { TiltCard } from "../components/ui/TiltCard";
import { SectionTitle } from "../components/ui/SectionTitle";

export function PartnerPage() {
  const location = useLocation();

  return (
    <div className="relative overflow-hidden min-h-screen bg-ink">
      {/* Hero */}
      <section className="section-shell relative pt-20 sm:pt-28 lg:pt-32 pb-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">
              <KeyRound className="h-3.5 w-3.5" />
              Integrate without replacing your stack
            </span>
            <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              Partner API,{" "}
              <span className="text-gradient">built for your system.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-mist sm:text-xl">
              Keep your existing driver database and login flow, then send
              compact trip summaries through a revocable API key.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="mailto:sofoniaskidus@gmail.com?subject=Drive%20Pulse%20Partner%20API"
                className="relative flex items-center justify-center gap-3 overflow-hidden rounded-full border border-sky/30 bg-sky/10 px-8 py-4 font-display text-lg font-bold text-sky transition hover:bg-sky/20"
              >
                <span className="relative z-10">Talk about integration</span>
              </a>
            </div>
          </motion.div>

          <motion.div className="relative">
            <DeviceRender
              type="laptop"
              src="/placeholders/admin-dashboard.svg"
              alt="Partner API integration diagram"
              className="max-w-none"
            />
          </motion.div>
        </div>
      </section>

      {/* Integration model */}
      <section className="section-shell py-24 sm:py-28 border-t border-white/8">
        <SectionTitle
          eyebrow="Integration model"
          title="One key, one company boundary"
          copy="Platform admins issue a revocable API key. Every request is scoped to that organization — one fleet never sees another fleet's drivers or trips."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Network,
              title: "Tenant isolation",
              copy: "Organization-scoped API access keeps fleet data separate.",
            },
            {
              icon: Database,
              title: "Compact ingestion",
              copy: "Idempotent trip-summary ingestion without raw telemetry.",
            },
            {
              icon: LayoutDashboard,
              title: "Company directory",
              copy: "Search, filter, and sort connected companies from one surface.",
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

        <div className="mt-14 rounded-[32px] border border-sky/20 bg-sky/5 p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-sky">
                Integration contract
              </p>
              <p className="mt-3 max-w-3xl text-base leading-7 text-white/90">
                Send an external driver ID, external trip ID, timestamps,
                score, risk, confidence, and model version. Repeating a trip
                ID updates the existing summary instead of creating
                duplicates.
              </p>
            </div>
            <a
              href="mailto:sofoniaskidus@gmail.com?subject=Drive%20Pulse%20Partner%20API"
              className="inline-flex shrink-0 items-center justify-center rounded-full border border-sky/30 bg-sky/10 px-5 py-3 text-sm font-semibold text-sky transition hover:bg-sky/20"
            >
              Talk about integration
            </a>
          </div>
        </div>
      </section>

      {/* What you send */}
      <section className="section-shell py-24 sm:py-28">
        <SectionTitle
          eyebrow="Integration contract"
          title="Compact trip summaries, minimal storage"
          copy="Share external IDs, scores, risk, confidence, and model versions — no driver password migration required."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "External driver ID", value: "Stable on your side" },
            { label: "External trip ID", value: "Idempotent ingestion" },
            { label: "Score + risk", value: "0–100 with band" },
            { label: "Confidence", value: "High / medium / low" },
            { label: "Model version", value: "Versioned results" },
            { label: "Timestamps", value: "Trip start / end" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-mist mb-2">
                  {item.label}
                </p>
                <p className="font-display text-xl font-semibold text-white">
                  {item.value}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-shell py-24 sm:py-28 border-t border-white/8">
        <div className="glass-panel relative overflow-hidden rounded-[40px] p-8 sm:p-12 text-center">
          <div className="relative z-10">
            <span className="eyebrow">Ready to connect?</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Start the integration
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-lg leading-8 text-mist">
              A small server-side adapter sends trip summaries when a trip is
              ready. No driver database moves, no password migration.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="mailto:sofoniaskidus@gmail.com?subject=Drive%20Pulse%20Partner%20API"
                className="relative flex items-center justify-center gap-3 overflow-hidden rounded-full border border-sky/30 bg-sky/10 px-10 py-5 font-display text-xl font-bold text-sky transition hover:bg-sky/20"
              >
                <span className="relative z-10">Talk about integration</span>
              </a>
              <Link
                to="/download"
                className="relative flex items-center justify-center gap-3 overflow-hidden rounded-full border border-white/15 bg-white/5 px-10 py-5 font-display text-xl font-bold text-white transition hover:bg-white/10"
              >
                <span className="relative z-10">Download App</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
