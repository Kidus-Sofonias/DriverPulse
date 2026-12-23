import { motion } from "framer-motion";
import { TiltCard } from "../ui/TiltCard";
import { CheckCircle2 } from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";

import { plans } from "../../data/siteContent";

export function PlansSection() {
  return (
    <section id="plans" className="section-shell py-24 sm:py-28">
      <SectionTitle
        eyebrow="Use Cases"
        title="Choose the rollout that fits your safety program"
        copy="The platform works for personal drivers who want coaching and for fleets that need oversight, labeling, and driver management."
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: index * 0.08, duration: 0.55 }}
          >
            <TiltCard
              className="h-full p-6"
              glow={
                index === 0
                  ? "rgba(155, 244, 159, 0.24)"
                  : "rgba(155, 244, 159, 0.2)"
              }
            >
              <div
                className={`rounded-[28px] border border-white/10 bg-gradient-to-br ${plan.accent} p-6`}
              >
                <p className="text-xs uppercase tracking-[0.2em] text-mist">
                  {plan.price}
                </p>
                <h3 className="mt-3 font-display text-3xl font-semibold text-white">
                  {plan.title}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-white/80">
                  {plan.copy}
                </p>

                <div className="mt-6 grid gap-3">
                  {plan.bullets.map((bullet) => (
                    <div
                      key={bullet}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate/70 px-4 py-3"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                      <span className="text-sm text-white/85">
                        {bullet}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
