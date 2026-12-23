import { motion } from "framer-motion";
import { TiltCard } from "../ui/TiltCard";
import { SectionTitle } from "../ui/SectionTitle";

import { driverFeatures, featureIcons } from "../../data/siteContent";

export function DriverFeaturesSection() {
  return (
    <section id="driver-features" className="section-shell py-24 sm:py-28">
      <SectionTitle
        eyebrow="Driver Features"
        title="A driver experience that feels calm, real-time, and deeply informative"
        copy="Every surface is designed to make sensor-rich safety data feel approachable, actionable, and trustworthy."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {driverFeatures.map((feature, index) => {
          const Icon =
            featureIcons[feature.key as keyof typeof featureIcons];
          return (
            <motion.div
              key={feature.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.06, duration: 0.55 }}
            >
              <TiltCard
                className="h-full p-5"
                glow={
                  index % 2 === 0
                    ? "rgba(155, 244, 159, 0.24)"
                    : "rgba(155, 244, 159, 0.28)"
                }
              >
                <div className="flex h-full flex-col">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-sky">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-mist">
                    {feature.copy}
                  </p>
                  <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-white/80">
                    {feature.detail}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
