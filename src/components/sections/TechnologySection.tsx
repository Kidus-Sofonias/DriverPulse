import { motion } from "framer-motion";
import { BrainCircuit, Globe2, Radar } from "lucide-react";
import { TiltCard } from "../ui/TiltCard";
import { SectionTitle } from "../ui/SectionTitle";

import { technologyCards } from "../../data/siteContent";

export function TechnologySection() {
  return (
    <section id="technology" className="section-shell py-24 sm:py-28">
      <div className="grid gap-10 xl:grid-cols-[0.56fr_0.44fr]">
        <div>
          <SectionTitle
            eyebrow="AI Insights"
            title="Explainable intelligence, not just a number"
            copy="Drive Pulse connects signal capture, event generation, confidence scoring, and rule-aware interpretation so results stay useful in the real world."
          />

          <TiltCard
            className="mt-10 overflow-hidden p-6"
            glow="rgba(155, 244, 159, 0.22)"
          >
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-mist">
                  Safety review pipeline
                </p>
                <div className="mt-6 rounded-[24px] border border-white/10 bg-slate/80 p-4">
                  <div className="grid gap-3">
                    {[
                      [
                        "Sensor batches",
                        "Trip samples arrive from the mobile app in bursts while the trip is active.",
                      ],
                      [
                        "Generated events",
                        "The backend turns spikes and instability into named events such as unstable motion.",
                      ],
                      [
                        "Score + confidence",
                        "The finalized trip stores score, risk level, confidence, and reasons together.",
                      ],
                      [
                        "Human review",
                        "Admins open the trip route, inspect events on the map, and confirm the safety story.",
                      ],
                    ].map(([title, copy], index) => (
                      <motion.div
                        key={title}
                        className="rounded-[20px] border border-white/10 bg-[#13263a] p-4"
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.08, duration: 0.4 }}
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-1 h-2.5 w-2.5 rounded-full bg-sky" />
                          <div>
                            <p className="font-semibold text-white">
                              {title}
                            </p>
                            <p className="mt-2 text-sm leading-6 text-mist">
                              {copy}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {technologyCards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5"
                  >
                    <h3 className="font-display text-xl font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-mist">
                      {card.copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>
        </div>

        <div className="space-y-5">
          <TiltCard className="p-5" glow="rgba(155, 244, 159, 0.2)">
            <p className="text-xs uppercase tracking-[0.2em] text-mist">
              Technology stack
            </p>
            <div className="mt-5 grid gap-3">
              {[
                {
                  icon: Radar,
                  title: "Real-time mobile sensors",
                  text: "GPS, accelerometer, and gyroscope sampling during a live trip.",
                },
                {
                  icon: BrainCircuit,
                  title: "Risk inference",
                  text: "Predictive scoring plus rule checks to increase explainability.",
                },
                {
                  icon: Globe2,
                  title: "Operational visibility",
                  text: "Role-based dashboards, review queues, and fleet analytics.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-sky" />
                      <p className="font-semibold text-white">
                        {item.title}
                      </p>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-mist">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </TiltCard>

          <TiltCard className="p-5" glow="rgba(155, 244, 159, 0.18)">
            <p className="text-xs uppercase tracking-[0.2em] text-mist">
              Model output snapshot
            </p>
            <div className="mt-5 rounded-[26px] border border-white/10 bg-slate/80 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-4xl text-white">0.89</p>
                  <p className="mt-1 text-sm text-mist">
                    confidence band: high
                  </p>
                </div>
                <div className="rounded-full border border-lime/20 bg-lime/10 px-3 py-1 text-xs text-lime">
                  low risk
                </div>
              </div>
              <div className="mt-5 space-y-3">
                {[
                  "Stable speed profile",
                  "Limited harsh braking pattern",
                  "Route behavior remained controlled",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-mist"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
