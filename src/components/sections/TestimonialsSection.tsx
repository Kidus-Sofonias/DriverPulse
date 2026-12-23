import { motion } from "framer-motion";
import { TiltCard } from "../ui/TiltCard";
import { SectionTitle } from "../ui/SectionTitle";

import { testimonials } from "../../data/siteContent";

export function TestimonialsSection() {
  return (
    <section className="section-shell py-24 sm:py-28">
      <SectionTitle
        eyebrow="Testimonials"
        title="Early feedback from real-world style users"
        copy="Drive Pulse is still in its early stage, so these quotes are framed as pilot and first-impression feedback rather than mature enterprise case studies."
        align="center"
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: index * 0.08, duration: 0.55 }}
          >
            <TiltCard
              className="h-full p-5"
              glow="rgba(155, 244, 159, 0.2)"
            >
              <p className="text-base leading-8 text-white/90">
                "{testimonial.quote}"
              </p>
              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="font-display text-lg text-white">
                  {testimonial.name}
                </p>
                <p className="mt-1 text-sm text-mist">{testimonial.role}</p>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
