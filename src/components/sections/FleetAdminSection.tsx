import { motion } from "framer-motion";
import { SectionTitle } from "../ui/SectionTitle";
import { ShieldCheck } from "lucide-react";

export function FleetAdminSection() {
  return (
    <section id="fleet-admin" className="section-shell py-24 sm:py-28">
      <div className="grid gap-10 xl:grid-cols-[0.48fr_0.52fr] xl:items-start">
        <div>
          <SectionTitle
            eyebrow="Admin / Fleet Management"
            title="Oversight for fleets without turning safety into noise"
            copy="The admin side is built for review speed, driver visibility, and trust. It helps teams spot risk faster while keeping access intentionally controlled."
          />

          <div className="mt-8 space-y-4">
            {[
              "Regular sign-up creates driver accounts for field use.",
              "Fleet tools only unlock for users whose backend role is already set to admin.",
              "Reviewers can inspect scores, events, predictions, labels, driver history, and risk distribution from one place.",
            ].map((line) => (
              <div
                key={line}
                className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-lime" />
                <p className="text-sm leading-6 text-mist">{line}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-3 shadow-glow sm:p-4">
          <img
            src="/placeholders/admin-dashboard.svg"
            alt="Drive Pulse admin dashboard showing fleet trips, risk levels, and review attention"
            className="block h-auto w-full rounded-[20px]"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
