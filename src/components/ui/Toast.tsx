import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useEffect } from "react";

type ToastProps = {
  visible: boolean;
  message: string;
  onClose: () => void;
};

export function Toast({ visible, message, onClose }: ToastProps) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) {
      return;
    }
    const timer = window.setTimeout(onClose, 3600);
    return () => window.clearTimeout(timer);
  }, [message, onClose, visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.aside
          role="status"
          aria-live="polite"
          className="site-toast"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="site-toast-check" aria-hidden="true"><Check size={18} /></span>
          <span className="site-toast-message">{message}</span>
          <button type="button" className="site-toast-close" onClick={onClose} aria-label="Dismiss notification">
            <X size={17} />
          </button>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
