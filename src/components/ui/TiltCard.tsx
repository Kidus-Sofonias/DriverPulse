import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import type { PropsWithChildren } from "react";

type TiltCardProps = PropsWithChildren<{
  className?: string;
  glow?: string;
}>;

export function TiltCard({ children, className = "", glow = "rgba(125, 211, 252, 0.28)" }: TiltCardProps) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springX = useSpring(rotateX, { stiffness: 180, damping: 18, mass: 0.25 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 18, mass: 0.25 });
  const background = useMotionTemplate`radial-gradient(circle at 50% 0%, ${glow}, transparent 45%)`;

  return (
    <div className="perspective-1200">
      <motion.div
        className={`glass-panel relative overflow-hidden rounded-[28px] ${className}`}
        style={{ rotateX: springX, rotateY: springY }}
        onMouseMove={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect();
          const px = (event.clientX - bounds.left) / bounds.width;
          const py = (event.clientY - bounds.top) / bounds.height;
          rotateX.set((0.5 - py) * 16);
          rotateY.set((px - 0.5) * 16);
        }}
        onMouseLeave={() => {
          rotateX.set(0);
          rotateY.set(0);
        }}
      >
        <motion.div className="pointer-events-none absolute inset-0 opacity-70" style={{ background }} />
        <div className="relative z-10">{children}</div>
      </motion.div>
    </div>
  );
}
