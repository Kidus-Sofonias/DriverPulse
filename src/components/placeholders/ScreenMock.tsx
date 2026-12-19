import { motion } from "framer-motion";

type ScreenMockProps = {
  title?: string;
  subtitle?: string;
  className?: string;
  accent?: "sky" | "aqua" | "lime" | "peach";
};

const accentColors: Record<string, string> = {
  sky: "bg-sky/10 border-sky/20 text-sky",
  aqua: "bg-aqua/10 border-aqua/20 text-aqua",
  lime: "bg-lime/10 border-lime/20 text-lime",
  peach: "bg-peach/10 border-peach/20 text-peach",
};

export function ScreenMock({
  title = "App interface",
  subtitle = "Preview placeholder",
  className = "",
  accent = "sky",
}: ScreenMockProps) {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-[24px] border border-white/10 bg-[#13263a] p-6 shadow-glow ${className}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="h-2 w-8 rounded-full bg-white/10" />
        <div className="h-2 w-4 rounded-full bg-white/10" />
        <div className="h-2 w-2 rounded-full bg-white/10" />
      </div>

      <div className="h-32 bg-[#0f172a] rounded-[16px] p-4 border border-white/5 flex flex-col">
        <div className="flex items-center gap-2 mb-4">
          <div className={`h-3 w-3 rounded-full ${accentColors[accent]}`} />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-mist">
            Drive Pulse
          </span>
        </div>
        <div className="flex-1 flex flex-col justify-center">
          <h3 className="font-display text-xl font-semibold text-white mb-2">
            {title}
          </h3>
          <p className="text-sm leading-6 text-mist">{subtitle}</p>
        </div>
        <div className="mt-auto flex items-center gap-3 pt-4 border-t border-white/5">
          <div className="h-10 w-10 rounded-full border border-white/10 bg-slate/900 flex items-center justify-center text-xs font-bold text-white">
            DP
          </div>
          <div className="flex-1 h-1 bg-white/5" />
          <div className="h-10 w-10 rounded-full border border-white/10 bg-slate/900 flex items-center justify-center text-xs font-bold text-white">
            0.89
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-wider text-mist">
        <span>Placeholder screenshot</span>
        <span>Replace with real asset</span>
      </div>
    </motion.div>
  );
}
