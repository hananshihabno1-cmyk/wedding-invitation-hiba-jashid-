import { motion, useReducedMotion } from 'framer-motion';
import { EASE_LUXURY } from '../utils/constants';

const DIRECTION_OFFSETS = {
  up: { x: 0, y: 26 },
  down: { x: 0, y: -22 },
  left: { x: -24, y: 0 },
  right: { x: 24, y: 0 },
  none: { x: 0, y: 0 },
};

export default function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  duration = 0.85,
  direction = 'up',
  amount = 0.16,
}) {
  const prefersReducedMotion = useReducedMotion();
  const offset = DIRECTION_OFFSETS[direction] || DIRECTION_OFFSETS.up;

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount, margin: '-36px' }}
      transition={{
        duration: prefersReducedMotion ? 0.35 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: EASE_LUXURY,
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealLine({
  children,
  className = '',
  delay = 0,
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.p
      className={className}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: prefersReducedMotion ? 0.3 : 0.72,
        delay: prefersReducedMotion ? 0 : delay,
        ease: EASE_LUXURY,
      }}
    >
      {children}
    </motion.p>
  );
}
