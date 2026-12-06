import { AnimatePresence, motion } from 'framer-motion';

export default function GalaxyTransition({ active }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="galaxy-transition"
          initial={{ clipPath: 'circle(0% at 50% 50%)' }}
          animate={{ clipPath: 'circle(150% at 50% 50%)' }}
          exit={{ clipPath: 'circle(0% at 50% 50%)' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        />
      )}
    </AnimatePresence>
  );
}
