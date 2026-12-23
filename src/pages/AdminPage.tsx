import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, UsersRound, LayoutDashboard, MapPin, Clock } from "lucide-react";
import { DeviceRender, ScreenMock } from "../components/placeholders";
import { TiltCard } from "../components/ui/TiltCard";
import { SectionTitle } from "../components/ui/SectionTitle";
import { MagneticButton } from "../components/ui/MagneticButton";

export function AdminPage() {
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
              <ShieldCheck className="h-3.5 w-3.5" />
              Oversight for fleets, without the noise
            </span>
            <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              Fleet intelligence,{" "}
              <span className="text-gradient">by design.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-mist sm:text-xl">
              Review flagged trips, inspect driver history, and manage risk
              from one control surface — access is intentionally controlled.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/download" className="relative flex items-center justify-center gap-3 overflow-hidden rounded-full border border-lime/40 bg-lime/90 px-8 py-4 font-display text-lg font-bold text-slate shadow-lime transition hover:bg-lime">
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 transition duration-500 group-hover:translate-x-full group-hover:opacity-100" />
                <span className="relative z-10">Download App</span>
              </Link>
            </div>
          </motion.div>

          <motion.div className="relative">
            <DeviceRender
              type="laptop"
              src="/placeholders/admin-dashboard.svg"
              alt="Fleet admin dashboard on laptop"
              className="max-w-none"
            />
          </motion.div>
        </div>
      </section>

      {/* Access model */}
      <section className="section-shell py-24 sm:py-28 border-t border-white/8">
        <SectionTitle
          eyebrow="Access model"
          title="Driver accounts vs admin controls"
          copy="Regular sign-up creates driver accounts. Fleet tools only unlock for users whose backend role is already set to admin."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {[
            {
              icon: UsersRound,
              title: "Driver accounts",
              copy: "Standard sign-up for field use. Trip capture, scores, and history.",
            },
            {
              icon: ShieldCheck,
              title: "Admin controls",
              copy: "Role-based unlock. Review queues, flagged trips, driver management, risk distribution.",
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
                <TiltCard className="p-6" glow="rgba(155, 244, 159, 0.2)">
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
      </section>

      {/* Live fleet */}
      <section className="section-shell py-24 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <SectionTitle
              eyebrow="Live fleet"
              title="Real-time visibility across every driver"
              copy="A polling endpoint feeds the admin live fleet dashboard, with a clear vehicle status and live WebSocket alerts."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Live driver map",
                "Clear live vehicle status",
                "WebSocket accident alerts",
                "Risk distribution at a glance",
              ].map((label, i) => (
                <span
                  key={label}
                  className="rounded-full border border-sky/20 bg-sky/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-sky"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
          <motion.div className="relative">
            <DeviceRender
              type="laptop"
              src="/placeholders/admin-dashboard.svg"
              alt="Live fleet dashboard"
              className="max-w-none"
            />
          </motion.div>
        </div>
      </section>

      {/* Review queue */}
      <section className="section-shell py-24 sm:py-28 border-t border-white/8">
        <SectionTitle
          eyebrow="Review queue"
          title="Flagged trips, Safe or Risky labels"
          copy="Admins inspect scores, events, predictions, labels, driver history, and risk distribution from one place."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: MapPin,
              title: "Route playback",
              copy: "Open the trip route and inspect events on the map.",
            },
            {
              icon: Clock,
              title: "Driver history",
              copy: "Review every finalized trip per driver.",
            },
            {
              icon: LayoutDashboard,
              title: "Risk distribution",
              copy: "See fleet-wide risk spread at a glance.",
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
                <TiltCard className="p-6" glow="rgba(155, 244, 159, 0.18)">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-aqua mb-6">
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
      </section>

      {/* CTA */}
      <section className="section-shell py-24 sm:py-28 border-t border-white/8">
        <div className="glass-panel relative overflow-hidden rounded-[40px] p-8 sm:p-12 text-center">
          <div className="relative z-10">
            <span className="eyebrow">Need fleet oversight?</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Explore the admin view
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-lg leading-8 text-mist">
              Role-based dashboards, review labels, and driver history — all
              behind intentional access control.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link to="/download" className="relative flex items-center justify-center gap-3 overflow-hidden rounded-full border border-lime/40 bg-lime/90 px-10 py-5 font-display text-xl font-bold text-slate shadow-lime transition hover:bg-lime">
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 transition duration-500 group-hover:translate-x-full group-hover:opacity-100" />
                <span className="relative z-10">Download App</span>
              </Link>
              <Link
                to="#"
                className="relative flex items-center justify-center gap-3 overflow-hidden rounded-full border border-white/15 bg-white/5 px-10 py-5 font-display text-xl font-bold text-white transition hover:bg-white/10"
              >
                <span className="relative z-10">Contact Sales</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
