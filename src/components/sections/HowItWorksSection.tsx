import { motion } from "framer-motion";
import { SectionTitle } from "../ui/SectionTitle";

import { processSteps } from "../../data/siteContent";

const processIcons = [
  { name: "Play", component: null },
  { name: "Radar", component: null },
  { name: "CloudUpload", component: null },
  { name: "BrainCircuit", component: null },
  { name: "ShieldCheck", component: null },
] as const;

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section-shell py-24 sm:py-28">
      <SectionTitle
        eyebrow="How It Works"
        title="A live sensor-to-insight pipeline that feels effortless"
        copy="From trip start to final risk review, the flow stays understandable for drivers and rich enough for operations teams."
        align="center"
      />

      <div className="relative mt-16">
        <div className="absolute left-[8%] right-[8%] top-10 hidden h-px bg-gradient-to-r from-transparent via-sky/35 to-transparent lg:block" />
        <div className="grid gap-5 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.step}
              className="glass-panel relative rounded-[28px] p-5"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.08, duration: 0.55 }}
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="font-display text-2xl text-white/25">
                  {step.step}
                </span>
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-sky/20 bg-sky/10 text-sky">
                  <span className="h-5 w-5 flex items-center justify-center text-[10px]">{step.step}</span>
                </div>
              </div>
              <h3 className="font-display text-xl font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-mist">
                {step.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
