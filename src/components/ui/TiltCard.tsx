import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { AriaRole, MouseEvent, PropsWithChildren } from "react";

type TiltCardProps = PropsWithChildren<{
  className?: string;
  contentClassName?: string;
  glow?: string;
  role?: AriaRole;
  reveal?: boolean;
}>;

export function TiltCard({
  children,
  className = "",
  contentClassName = "",
  glow,
  role,
  reveal = false,
}: TiltCardProps) {
  const reduceMotion = useReducedMotion();
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 190, damping: 22, mass: 0.6 });
  const rotateY = useSpring(tiltY, { stiffness: 190, damping: 22, mass: 0.6 });

  function handlePointerMove(event: MouseEvent<HTMLDivElement>) {
    if (reduceMotion) {
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    tiltX.set(-y * 7);
    tiltY.set(x * 7);
  }

  function resetTilt() {
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <motion.div
      className={`road-flat-card ${className}`}
      role={role}
      initial={reveal ? { opacity: 0, y: 20 } : undefined}
      whileInView={reveal ? { opacity: 1, y: 0 } : undefined}
      viewport={reveal ? { once: true, amount: 0.2 } : undefined}
      style={{
        rotateX: reduceMotion ? 0 : rotateX,
        rotateY: reduceMotion ? 0 : rotateY,
        transformPerspective: 1000,
        boxShadow: glow ? `0 18px 48px ${glow}` : undefined,
      }}
      onMouseMove={handlePointerMove}
      onMouseLeave={resetTilt}
      whileHover={reduceMotion ? undefined : { y: -5, scale: 1.01 }}
      transition={reveal ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] } : { type: "spring", stiffness: 220, damping: 22 }}
    >
      <span className="road-card-stack-layer road-card-stack-back" aria-hidden="true" />
      <span className="road-card-stack-layer road-card-stack-middle" aria-hidden="true" />
      <div className={`road-card-content ${contentClassName}`}>{children}</div>
    </motion.div>
  );
}
