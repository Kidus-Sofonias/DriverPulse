import { motion } from "framer-motion";
import { Sparkles, Radar, BrainCircuit, UsersRound, Languages } from "lucide-react";
import { MagneticButton } from "../ui/MagneticButton";
import { SectionTitle } from "../ui/SectionTitle";

import { appVersion, apkSizeMB } from "../../data/siteContent";

const brandName = "Drive Pulse";

export function FinalCTASection() {
  return (
    <section id="final-cta" className="section-shell py-24 sm:py-28">
      <div className="glass-panel relative overflow-hidden rounded-[40px] p-8 sm:p-10 lg:p-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(125,211,252,0.16),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(199,243,107,0.14),transparent_24%)]" />
        <div className="relative z-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />v{appVersion} — Ready to
              deploy
            </span>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Turn every trip into a clearer safety decision.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-mist">
              Use {brandName} to collect real sensor data, receive
              AI-powered trip scores, and give fleet teams the visibility
              they need — all backed by a live infrastructure on Render +
              Supabase PostgreSQL.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-mist">
              Android APK v{appVersion} ({apkSizeMB}) is ready for
              sideloading. The backed is deployed, database is migrated, and
              the product is fully operational for pilot testing and
              production rollout.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/download"
                className="relative flex items-center justify-center gap-3 overflow-hidden rounded-full border border-lime/40 bg-lime/90 px-8 py-4 font-display text-lg font-bold text-slate shadow-lime transition hover:bg-lime"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 transition duration-500 group-hover:translate-x-full group-hover:opacity-100" />
                <span className="relative z-10">Download App</span>
              </a>
              <a
                href="/admin"
                className="relative flex items-center justify-center gap-3 overflow-hidden rounded-full border border-white/15 bg-white/5 px-8 py-4 font-display text-lg font-bold text-white transition hover:bg-white/10"
              >
                <span className="relative z-10">Explore Admin View</span>
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: Radar,
                title: "Sensor-rich capture",
                text: "Live GPS, accelerometer, and gyroscope collection during active trips.",
              },
              {
                icon: BrainCircuit,
                title: "AI safety scoring",
                text: "Confidence-aware predictions and readable risk reasoning for every finalized trip.",
              },
              {
                icon: UsersRound,
                title: "Fleet visibility",
                text: "Role-based dashboards, review labels, driver history, and oversight at scale.",
              },
              {
                icon: Languages,
                title: "Local adoption",
                text: "English, Amharic, and Oromo support help teams roll out safely and confidently.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5"
                >
                  <Icon className="h-5 w-5 text-lime" />
                  <h3 className="mt-4 font-display text-xl text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-mist">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
