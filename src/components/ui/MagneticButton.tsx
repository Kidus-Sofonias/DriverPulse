import type { HTMLMotionProps } from "framer-motion";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useMemo } from "react";
import type { ReactNode } from "react";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  to?: string;
  download?: string;
  variant?: "primary" | "secondary";
  className?: string;
} & Omit<HTMLMotionProps<"span">, "children" | "ref">;

export function MagneticButton({
  children,
  href = "#",
  to,
  download,
  variant = "primary",
  className = "",
  ...rest
}: MagneticButtonProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { stiffness: 170, damping: 16, mass: 0.2 });
  const y = useSpring(mouseY, { stiffness: 170, damping: 16, mass: 0.2 });

  const variantClass = useMemo(() => {
    if (variant === "secondary") {
      return "border-white/15 bg-white/5 text-white hover:border-sky/40 hover:bg-white/10";
    }
    return "border-lime/40 bg-lime/90 text-slate shadow-lime hover:bg-lime";
  }, [variant]);

  return (
    <motion.span
      className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full border px-5 py-3 text-sm font-semibold transition ${variantClass} ${className}`}
      style={{ x, y }}
      onMouseMove={(event: any) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        mouseX.set((event.clientX - bounds.left - bounds.width / 2) * 0.12);
        mouseY.set((event.clientY - bounds.top - bounds.height / 2) * 0.18);
      }}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
      whileTap={{ scale: 0.98 }}
    >
      <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/18 to-white/0 opacity-0 transition duration-500 group-hover:translate-x-full group-hover:opacity-100" />
      {to ? (
        <Link
          to={to}
          className="relative z-10 flex items-center gap-2"
          {...(download ? { download } : {})}
        >
          {children}
          <ArrowSwap />
        </Link>
      ) : (
        <a
          href={href}
          download={download}
          className="relative z-10 flex items-center gap-2"
          {...(rest as any)}
        >
          {children}
          <ArrowSwap />
        </a>
      )}
    </motion.span>
  );
}

function ArrowSwap() {
  return (
    <span className="button-icon-swap relative h-4 w-4" aria-hidden="true">
      <ArrowUpRight className="button-icon button-icon-current h-4 w-4" />
      <ArrowRight className="button-icon button-icon-next h-4 w-4" />
    </span>
  );
}
