import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

// Staggered fade-in-up for a single element
export function FadeInUp({
  children,
  delay = 0,
  duration = 0.6,
  className = '',
  style = {},
  once = true,
}) {
  const [ref, inView] = useInView({ triggerOnce: once, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Container that staggers its children
export function StaggerContainer({
  children,
  staggerDelay = 0.1,
  className = '',
  style = {},
  once = true,
}) {
  const [ref, inView] = useInView({ triggerOnce: once, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: staggerDelay } },
      }}
    >
      {children}
    </motion.div>
  );
}

// Child item variant — wrap children inside StaggerContainer with this
export function StaggerItem({ children, className = '', style = {} }) {
  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
}

// Slide in from side
export function SlideIn({ children, from = 'left', delay = 0, once = true, className = '' }) {
  const [ref, inView] = useInView({ triggerOnce: once, threshold: 0.1 });
  const x = from === 'left' ? -48 : 48;
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, x }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Scale in
export function ScaleIn({ children, delay = 0, once = true, className = '' }) {
  const [ref, inView] = useInView({ triggerOnce: once, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
