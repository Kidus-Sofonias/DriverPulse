import { motion } from "framer-motion";
import { Menu, ShieldCheck } from "lucide-react";

const topMetrics = [
  { label: "Trips tracked", value: "2" },
  { label: "Need review", value: "2" },
  { label: "Average score", value: "100" },
  { label: "Average confidence", value: "100%" },
];

const queueRows = [
  { driver: "sofoniaskidus@gmail.com", detail: "2 pending reviews, 0 high-risk trips", score: "100" },
];

export function DashboardScene() {
  return (
    <motion.div
      className="glass-panel relative overflow-hidden rounded-[34px] p-5 shadow-glow"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(155,244,159,0.14),transparent_26%),radial-gradient(circle_at_left,rgba(155,244,159,0.1),transparent_20%)]" />

      <div className="relative z-10">
        <div className="rounded-[28px] border border-sky/20 bg-[#122539] px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl border border-sky/20 bg-white/[0.03] text-white">
              <Menu className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-mist">Drive Pulse</p>
              <h3 className="font-display text-2xl font-semibold text-white">Home</h3>
              <p className="text-xs text-mist">admin@sdb.com</p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-xs uppercase tracking-[0.22em] text-sky">Admin ops</p>
          <h4 className="mt-3 font-display text-4xl font-semibold text-white">Driver safety command</h4>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80">
            Review fleet risk, spot the strongest drivers, and jump straight into the trips that need human attention.
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {topMetrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-sky">{metric.label}</p>
              <p className="mt-2 font-display text-2xl font-semibold text-white">{metric.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-mist">Best driver</p>
                <h4 className="mt-2 font-display text-xl text-white">Top performer</h4>
              </div>
              <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-mist">
              Top performer appears after a driver has at least 5 finalized trips.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-mist">Drivers to watch</p>
                <h4 className="mt-2 font-display text-xl text-white">Attention queue</h4>
              </div>
              <div className="rounded-full border border-sky/20 bg-sky/10 px-4 py-2 text-sm font-semibold text-white">
                Open review
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {queueRows.map((row) => (
                <div key={row.driver} className="rounded-[22px] border border-white/10 bg-slate/70 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-white">{row.driver}</p>
                      <p className="text-sm text-mist">{row.detail}</p>
                    </div>
                    <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-sm font-semibold text-emerald-300">
                      {row.score}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-mist">Risk mix</p>
            <h4 className="mt-2 font-display text-xl text-white">Fleet risk breakdown</h4>
            <div className="mt-6 h-3 rounded-full bg-white/5">
              <motion.div
                className="h-full w-[98%] rounded-full bg-gradient-to-r from-lime to-aqua"
                initial={{ scaleX: 0, originX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              />
            </div>
            <div className="mt-5 flex flex-wrap gap-4 text-xs text-mist">
              <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-lime" />low 2</span>
              <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-peach" />medium 0</span>
              <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-rose-300" />high 0</span>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-mist">Score distribution</p>
            <h4 className="mt-2 font-display text-xl text-white">Trips by score band</h4>
            <div className="mt-6 grid gap-3 sm:grid-cols-4">
              {[
                { label: "0-39", value: "0", active: false },
                { label: "40-59", value: "0", active: false },
                { label: "60-79", value: "0", active: false },
                { label: "80-100", value: "2", active: true },
              ].map(({ label, value, active }) => (
                <div key={label} className="rounded-[22px] border border-white/10 bg-slate/70 p-3 text-center">
                  <div className={`mx-auto h-24 w-full rounded-[18px] border border-sky/20 ${active ? "bg-sky/90" : "bg-[#17304a]"}`} />
                  <p className="mt-3 font-display text-xl text-white">{value}</p>
                  <p className="text-xs text-mist">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
