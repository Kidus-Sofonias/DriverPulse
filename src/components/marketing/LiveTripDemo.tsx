import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Gauge, MapPinned, Pause, Play, TriangleAlert } from "lucide-react";

const checkpoints = [
  { title: "Trip start", x: 18, y: 70, detail: "Trip opened and location sampling started.", badge: "Live", event: "Session opened", score: 92 },
  { title: "Unstable motion", x: 38, y: 58, detail: "Unstable motion event placed on the route for reviewer context.", badge: "Event", event: "Unstable motion", score: 65 },
  { title: "Hard braking", x: 56, y: 46, detail: "Braking spike appears as a second review marker on the map.", badge: "Event", event: "Hard braking", score: 48 },
  { title: "Trip end", x: 76, y: 32, detail: "The route is complete and the admin can inspect event markers.", badge: "Done", event: "Trip end", score: 72 },
];

export function LiveTripDemo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) {
      return;
    }
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % checkpoints.length);
    }, 2200);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  const focusedIndex = hoveredIndex ?? activeIndex;
  const active = checkpoints[focusedIndex];
  const progress = useMemo(() => ((activeIndex + 1) / checkpoints.length) * 100, [activeIndex]);

  const handleScrub = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const index = Math.round((Number(event.target.value) / 100) * (checkpoints.length - 1));
    setActiveIndex(index);
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const nextCheckpoint = useCallback(() => {
    setActiveIndex((current) => (current + 1) % checkpoints.length);
  }, []);

  const prevCheckpoint = useCallback(() => {
    setActiveIndex((current) => (current - 1 + checkpoints.length) % checkpoints.length);
  }, []);

  return (
    <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
      <div className="glass-panel overflow-hidden rounded-[32px] p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-mist">Simulated trip playback</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white">Route playback with event markers</h3>
          </div>
          <div className="flex items-center gap-3">
            {/* Live score counter */}
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-sky/20 bg-sky/10 px-4 py-2">
              <Gauge className="h-3.5 w-3.5 text-sky" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={checkpoints[activeIndex].score}
                  className="font-display text-sm font-bold text-white"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.25 }}
                >
                  {checkpoints[activeIndex].score}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="rounded-full border border-sky/20 bg-sky/10 px-4 py-2 text-xs text-sky">Hover events</div>
          </div>
        </div>

        <div className="relative mt-5 overflow-hidden rounded-[28px] border border-white/10 bg-[#13263a] p-4">
          <div className="rounded-[24px] border border-white/10 bg-[#d9d9d9] p-3">
            <div className="relative h-[240px] overflow-hidden rounded-[20px] bg-[linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:48px_48px]">
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
                <path
                  d="M18 70 C26 64, 32 58, 38 58 S48 52, 56 46 S66 38, 76 32"
                  fill="none"
                  stroke="rgba(22,119,255,0.18)"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d="M18 70 C26 64, 32 58, 38 58 S48 52, 56 46 S66 38, 76 32"
                  fill="none"
                  stroke="#1677FF"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>

              <div className="absolute left-[16%] top-[66%] grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-emerald-500 text-xs font-bold text-white">
                S
              </div>
              <div className="absolute left-[74%] top-[28%] grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-rose-500 text-xs font-bold text-white">
                E
              </div>

              {checkpoints.slice(1, 3).map((point, index) => {
                const isFocused = focusedIndex === index + 1;
                return (
                  <button
                    key={point.title}
                    type="button"
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${point.x}%`, top: `${point.y}%` }}
                    onMouseEnter={() => setHoveredIndex(index + 1)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <motion.div
                      className={`h-5 w-5 rounded-full border-2 border-white ${isFocused ? "bg-[#ffb780]" : "bg-[#7dd3fc]"}`}
                      animate={isFocused ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                      transition={{ duration: 1.1, repeat: isFocused ? Infinity : 0 }}
                    />
                    {isFocused ? (
                      <div className="absolute left-1/2 top-[-10px] w-max -translate-x-1/2 -translate-y-full rounded-xl border border-white/10 bg-[#122539] px-3 py-2 text-xs text-white shadow-glow">
                        {point.event}
                      </div>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 rounded-[24px] border border-white/10 bg-slate/85 p-4 shadow-glow">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-mist">Playback progress</p>
                <p className="mt-2 text-lg font-semibold text-white">{checkpoints[activeIndex].title}</p>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase tracking-[0.18em] text-mist">Current state</p>
                <p className="mt-2 text-sm font-semibold text-lime">{checkpoints[activeIndex].badge}</p>
              </div>
            </div>

            {/* Playback controls */}
            <div className="mb-3 flex items-center gap-3">
              <button
                type="button"
                onClick={prevCheckpoint}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-mist transition hover:text-white"
              >
                ←
              </button>
              <button
                type="button"
                onClick={togglePlay}
                className="grid h-9 w-9 place-items-center rounded-full border border-sky/20 bg-sky/10 text-sky transition hover:bg-sky/20"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={nextCheckpoint}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-mist transition hover:text-white"
              >
                →
              </button>

              {/* Scrubber */}
              <input
                type="range"
                min="0"
                max="100"
                value={(activeIndex / (checkpoints.length - 1)) * 100}
                onChange={handleScrub}
                className="flex-1 h-1.5 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #7dd3fc ${progress}%, rgba(255,255,255,0.08) ${progress}%)`,
                  accentColor: "#7dd3fc",
                }}
              />
            </div>

            <div className="h-2 rounded-full bg-white/8">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-aqua via-sky to-lime"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.6 }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="glass-panel rounded-[32px] p-5">
          <div className="flex items-center gap-3">
            <MapPinned className="h-5 w-5 text-sky" />
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-mist">Selected event</p>
              <h4 className="mt-1 font-display text-xl text-white">{active.event}</h4>
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={active.title}
              className="mt-4 text-base leading-7 text-mist"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              {active.detail}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="glass-panel rounded-[32px] p-5">
          <p className="text-xs uppercase tracking-[0.22em] text-mist">Admin review benefit</p>
          <div className="mt-4 space-y-3">
            {[
              { icon: TriangleAlert, title: "See where it happened", text: "Event markers sit on the route instead of floating as disconnected list items." },
              { icon: MapPinned, title: "Hover for context", text: "On web, reviewers can hover event pins to read the event type instantly." },
              { icon: Gauge, title: "Tie score to route", text: "The final score becomes easier to trust when reviewers can inspect location-linked events." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-aqua" />
                    <p className="font-semibold text-white">{item.title}</p>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-mist">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
