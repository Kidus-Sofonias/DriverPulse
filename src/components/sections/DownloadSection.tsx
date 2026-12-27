import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";

import { appDownloadFeatures, appVersion, apkSizeMB, buildDate, infrastructureStatus } from "../../data/siteContent";

export function DownloadSection() {
  return (
    <section id="download" className="section-shell py-24 sm:py-28">
      <div className="glass-panel relative overflow-hidden rounded-[40px] p-6 sm:p-8 lg:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(125,211,252,0.12),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(199,243,107,0.10),transparent_28%)]" />
        <div className="relative z-10">
          <SectionTitle
            eyebrow="Download the App"
            title="Drive Pulse for Android — ready to install"
            copy="The Android APK is packaged and available for direct download. Sideload it to start capturing trips, receiving scores, and exploring the full driving intelligence pipeline."
            align="center"
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.45fr_0.55fr] lg:items-center">
            <motion.div
              className="flex flex-col items-center gap-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative">
                <div className="absolute inset-0 animate-pulseSlow rounded-[32px] bg-sky/20 blur-2xl" />
                <div className="relative grid h-44 w-36 place-items-center rounded-[32px] border border-sky/20 bg-gradient-to-b from-[#13263a] to-[#0a1727] shadow-glow">
                  <div className="absolute right-2 top-2 h-1 w-6 rounded-full bg-white/15" />
                  <div className="h-14 w-14 text-sky" />
                </div>
              </div>

              <div className="text-center">
                <p className="font-display text-xl font-semibold text-white">
                  Drive Pulse
                </p>
                <p className="mt-1 text-sm text-mist">Android APK</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.1,
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-mist">
                    Version
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold text-white">
                    v{appVersion}
                  </p>
                </div>
                <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-mist">
                    File Size
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold text-white">
                    {apkSizeMB}
                  </p>
                </div>
                <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-mist">
                    Build Date
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold text-white">
                    {buildDate}
                  </p>
                </div>
                <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-mist">
                    Platform
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold text-white">
                    Android
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href="/download"
                  className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-full border border-lime/40 bg-lime/90 px-8 py-4 font-display text-lg font-bold text-slate shadow-lime transition hover:bg-lime"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 transition duration-500 group-hover:translate-x-full group-hover:opacity-100" />
                  <Download className="relative z-10 h-6 w-6" />
                  <span className="relative z-10">Download APK</span>
                </a>
                <p className="mt-3 text-center text-xs text-mist">
                  Sideload on any Android device. Enable "Install from
                  unknown sources" in settings.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {appDownloadFeatures.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
              >
                <span className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                <span className="text-sm leading-6 text-mist">
                  {feature}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            className="mt-8 rounded-[28px] border border-white/10 bg-white/[0.03] p-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p className="text-center text-xs uppercase tracking-[0.2em] text-mist">
              Live Infrastructure Status
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-4">
              {infrastructureStatus.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-lime shadow-[0_0_10px_rgba(199,243,107,0.6)]" />
                  <span className="text-sm font-semibold text-white">
                    {item.label}
                  </span>
                  <span className="text-sm text-mist">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
