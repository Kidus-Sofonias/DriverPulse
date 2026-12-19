import { motion } from "framer-motion";

type DeviceRenderProps = { type?: "phone" | "laptop" | "tablet"; src: string; alt: string; className?: string; screenClassName?: string };

export function DeviceRender({ type = "phone", src, alt, className = "", screenClassName = "" }: DeviceRenderProps) {
  return <motion.figure className={`road-screen-placeholder ${className}`} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .4 }}>
    <div className="road-screen-placeholder-label">DRIVE PULSE / {type.toUpperCase()}</div>
    <img src={src} alt={alt} className={`w-full h-auto object-cover block ${screenClassName}`} loading="lazy" />
  </motion.figure>;
}
