import { motion } from "framer-motion";
import { Route } from "lucide-react";

type ScreenProps = { src: string; alt: string; label?: string };

function RoadScreen({ src, alt, label, wide = false }: ScreenProps & { wide?: boolean }) {
  return <motion.figure className={`road-screen ${wide ? "road-screen-wide" : ""}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .45 }}>
    <div className="road-screen-top"><span><Route size={14} /> {label}</span><span>DRIVE PULSE / LIVE</span></div>
    <img src={src} alt={alt} />
    <figcaption><i /> REAL APP SCREEN <span>EN · AM · OM</span></figcaption>
  </motion.figure>;
}

export function CinematicPhone(props: ScreenProps) { return <div className="road-screen-stage"><RoadScreen {...props} /></div>; }
export function LaptopShowcase(props: ScreenProps) { return <div className="road-screen-stage road-screen-stage-wide"><RoadScreen {...props} wide /></div>; }
