import { motion, useMotionValue, useSpring } from "framer-motion";
import { Loader2, Menu, Upload, X } from "lucide-react";
import { useState } from "react";

const floatingStats = [
  { label: "Theme shown", value: "Dark mode", className: "-left-10 top-12 hidden lg:flex" },
  { label: "Capture mode", value: "Demo", className: "-right-8 top-24 hidden md:flex" },
  { label: "Backend health", value: "Live on Render", className: "left-6 bottom-8 hidden sm:flex" },
];

export function PhoneScene() {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 180, damping: 20, mass: 0.25 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 20, mass: 0.25 });

  const [sampleCount, setSampleCount] = useState(0);
  const [uploadHealth, setUploadHealth] = useState("Not synced yet");
  const [isSyncing, setIsSyncing] = useState(false);
  const [tripActive, setTripActive] = useState(true);
  const [elapsedTime, setElapsedTime] = useState("00:00:32");

  const handleSyncBatch = async () => {
    if (isSyncing) return;
    setIsSyncing(true);
    setUploadHealth("Simulating sensor batch...");

    // Simulate a sensor batch upload delay (no real device sensors accessed)
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setSampleCount((prev) => prev + 1);
    setUploadHealth("Batch uploaded (demo)");
    setIsSyncing(false);
  };

  const handleEndTrip = () => {
    setTripActive(false);
    setUploadHealth("Trip ended");
  };

  return (
    <div className="perspective-1200 relative mx-auto w-full max-w-[560px]">
      <div className="absolute inset-0 -z-10 bg-radial-glow blur-3xl" />

      {floatingStats.map((item, index) => (
        <motion.div
          key={item.label}
          className={`glass-panel absolute items-center gap-3 rounded-2xl px-4 py-3 text-sm ${item.className}`}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-lime shadow-[0_0_18px_rgba(199,243,107,0.7)]" />
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-mist">{item.label}</p>
            <p className="font-semibold text-white">{item.value}</p>
          </div>
        </motion.div>
      ))}

      <motion.div
        className="relative mx-auto w-full max-w-[360px]"
        style={{ rotateX: springX, rotateY: springY }}
        onMouseMove={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect();
          const px = (event.clientX - bounds.left) / bounds.width;
          const py = (event.clientY - bounds.top) / bounds.height;
          rotateX.set((0.5 - py) * 18);
          rotateY.set((px - 0.5) * 18);
        }}
        onMouseLeave={() => {
          rotateX.set(0);
          rotateY.set(0);
        }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-x-10 -top-4 h-12 rounded-full bg-sky/20 blur-2xl" />
        <div className="glass-panel relative overflow-hidden rounded-[42px] border border-white/15 p-3 shadow-glow">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(94,234,212,0.18),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent_55%)]" />
          <div className="relative z-10 overflow-hidden rounded-[34px] border border-white/10 bg-slate/95 p-4">
            <div className="mx-auto mb-4 h-1.5 w-20 rounded-full bg-white/10" />

            <div className="rounded-[28px] border border-sky/20 bg-[#13263a] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-sky/20 bg-white/[0.03] text-white">
                  <Menu className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-mist">Drive Pulse</p>
                  <h3 className="font-display text-[1.45rem] leading-none text-white">Active Trip</h3>
                  <p className="mt-1 text-xs text-mist">sofoniaskidus@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-[30px] border border-sky/20 bg-[#0f1f31] p-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-mist">Trip lifecycle</p>
              <h4 className="mt-3 font-display text-[1.6rem] leading-tight text-white">Active trip monitor</h4>

              <div className={`mt-4 inline-flex rounded-full border px-4 py-2 text-sm font-semibold ${
                tripActive
                  ? "border-emerald-300/15 bg-emerald-300/10 text-emerald-300"
                  : "border-rose-300/15 bg-rose-300/10 text-rose-300"
              }`}>
                {tripActive ? "Trip in progress" : "Trip ended"}
              </div>

              <div className="mt-4 grid gap-3">
                {[
                  ["Elapsed time", elapsedTime],
                  ["Samples uploaded", String(sampleCount)],
                  ["Sync status", tripActive ? "Demo" : "Offline"],
                  ["Started", "4/13/2026, 12:45:58 PM"],
                  ["Current upload health", uploadHealth],
                ].map(([label, value], index) => (
                  <div
                    key={label}
                    className={`rounded-[22px] border border-sky/20 bg-[#17304a] px-4 py-4 ${
                      index === 3 || index === 4 ? "min-h-[86px]" : "min-h-[74px]"
                    }`}
                  >
                    <p className="text-[10px] uppercase tracking-[0.2em] text-mist">{label}</p>
                    <p className="mt-3 font-display text-[1.1rem] leading-tight text-white">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-[22px] border border-sky/20 bg-[#17304a] p-4">
                <p className="font-display text-base text-white">Current upload health</p>
                <div className="mt-4 space-y-3">
                  <button
                    type="button"
                    disabled={!tripActive || isSyncing}
                    onClick={handleSyncBatch}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-sky/20 bg-[#11253a] px-4 py-3 text-sm font-semibold text-white transition disabled:opacity-40"
                  >
                    {isSyncing ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Upload className="h-4 w-4" />
                    )}
                    {isSyncing ? "Syncing..." : "Sync sensor batch"}
                  </button>
                  <button
                    type="button"
                    disabled={!tripActive}
                    onClick={handleEndTrip}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-rose-300/15 bg-rose-300/10 px-4 py-3 text-sm font-semibold text-rose-300 transition disabled:opacity-40"
                  >
                    <X className="h-4 w-4" />
                    End trip
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
