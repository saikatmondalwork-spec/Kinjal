import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 700);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 bg-[#0A0A0C] flex items-center justify-center px-6"
          aria-hidden="true"
        >
          <div className="max-w-md w-full border border-white/10 bg-[#131317] rounded-xl p-8 text-center">
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="font-mono-tech text-xs tracking-[0.18em] uppercase text-[#FF6B00]"
            >
              Plastic Engineering Portfolio
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.06 }}
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mt-2 leading-none"
            >
              Kinjal Charit
            </motion.p>
            <div className="mt-6 h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="h-full bg-gradient-to-r from-[#FF9436] via-[#FF6B00] to-[#B82900] origin-left"
              />
            </div>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-4 text-xs text-[#A1A1AA] hover:text-white transition-colors"
            >
              Skip intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
