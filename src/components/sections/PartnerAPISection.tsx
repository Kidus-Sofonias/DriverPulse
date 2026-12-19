import { motion } from "framer-motion";
import { Network, KeyRound, Database, LayoutDashboard } from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";

import { partnerFeatures } from "../../data/siteContent";

export function PartnerAPISection() {
  return (
    <section id="partner-api" className="section-shell py-24 sm:py-28">
      <div className="grid gap-10 xl:grid-cols-[0.44fr_0.56fr] xl:items-start">
        <div>
          <SectionTitle
            eyebrow="Partner API"
            title="Add safety intelligence to the system your company already runs"
            copy="Drive Pulse gives companies a low-friction integration path: keep your existing driver database and login flow, then send the trip results your operations team needs."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              "API-key access",
              "Tenant isolation",
              "No raw telemetry required",
            ].map((label) => (
              <span
                key={label}
                className="rounded-full border border-lime/20 bg-lime/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-lime"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {partnerFeatures.map((feature, index) => {
            const Icon = [Network, KeyRound, Database, LayoutDashboard][index];
            return (
              <motion.div
                key={feature.title}
                className="glass-panel rounded-[28px] p-5"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
              >
                <Icon className="h-5 w-5 text-sky" />
                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-mist">
                  {feature.copy}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 rounded-[32px] border border-sky/20 bg-sky/5 p-6 sm:p-8">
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
      </div>
    </section>
  );
}
