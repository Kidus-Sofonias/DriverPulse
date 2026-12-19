import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { X, CarFront } from "lucide-react";
import { SectionTitle } from "../components/ui/SectionTitle";

export function NotFoundPage() {
  const location = useLocation();

  return (
    <div className="relative overflow-hidden min-h-screen bg-ink flex flex-col items-center justify-center text-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-sky mb-6">
          <X className="h-4 w-4" />
          404
        </div>
        <h1 className="font-display text-9xl font-bold text-white leading-none mb-2 tracking-tighter">
          404
        </h1>
        <p className="mt-4 text-lg text-mist">
          The page at <span className="text-sky font-mono">{location.pathname}</span> couldn't be found.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link to="/" className="relative flex items-center justify-center gap-3 overflow-hidden rounded-full border border-lime/40 bg-lime/90 px-8 py-4 font-display text-lg font-bold text-slate shadow-lime transition hover:bg-lime">
            <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 transition duration-500 group-hover:translate-x-full group-hover:opacity-100" />
            <span className="relative z-10">Back to Home</span>
          </Link>
          <Link to="/download" className="relative flex items-center justify-center gap-3 overflow-hidden rounded-full border border-white/15 bg-white/5 px-8 py-4 font-display text-lg font-bold text-white transition hover:bg-white/10">
            <span className="relative z-10">Download App</span>
          </Link>
        </div>
      </motion.div>

      <div className="absolute inset-0 -z-10 bg-radial-glow blur-3xl" />
    </div>
  );
}
