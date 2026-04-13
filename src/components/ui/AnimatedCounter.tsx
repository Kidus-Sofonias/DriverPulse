import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

type AnimatedCounterProps = {
  value: number;
  suffix?: string;
  label: string;
  decimals?: number;
};

export function AnimatedCounter({ value, suffix = "", label, decimals = 0 }: AnimatedCounterProps) {
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => latest.toFixed(decimals));
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const unsubscribe = rounded.on("change", (latest) => setDisplay(latest));
    return unsubscribe;
  }, [rounded]);

  return (
    <motion.div
      className="glass-panel rounded-[28px] p-6"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      onViewportEnter={() => {
        animate(motionValue, value, { duration: 1.6, ease: [0.16, 1, 0.3, 1] });
      }}
    >
      <div className="font-display text-4xl font-semibold text-white">
        {display}
        {suffix}
      </div>
      <p className="mt-2 text-sm text-mist">{label}</p>
    </motion.div>
  );
}
