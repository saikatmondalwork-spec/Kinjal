import { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label[for], [role="button"]';

export function SmoothCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Silky spring-interpolated ambient spotlight following the pointer
  const glowX = useSpring(mouseX, { stiffness: 120, damping: 26, mass: 0.85 });
  const glowY = useSpring(mouseY, { stiffness: 120, damping: 26, mass: 0.85 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine)');
    const syncPointerMode = () => setEnabled(mediaQuery.matches);
    syncPointerMode();

    mediaQuery.addEventListener('change', syncPointerMode);
    return () => mediaQuery.removeEventListener('change', syncPointerMode);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible((prev) => (prev ? prev : true));

      const target = e.target as Element | null;
      setIsHovering(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const handleMouseLeave = () => {
      setVisible(false);
      setIsHovering(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* Smooth burnt-orange ambient light aura (no circle outline or dot) */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? (isHovering ? 1 : 0.8) : 0,
          scale: isHovering ? 1.15 : 1,
        }}
        transition={{
          opacity: { duration: 0.2 },
          scale: { type: 'spring', stiffness: 220, damping: 28 },
        }}
        className="fixed top-0 left-0 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.16)_0%,rgba(255,130,30,0.06)_38%,transparent_70%)] blur-xl"
      />
    </div>
  );
}
