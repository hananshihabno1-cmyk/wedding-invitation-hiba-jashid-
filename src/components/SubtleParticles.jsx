import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function seededRand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Subtle warm champagne-gold dust motes drifting softly over royal burgundy bands.
 */
export default function SubtleParticles({ count = 10 }) {
  const prefersReducedMotion = useReducedMotion();

  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${6 + seededRand(i + 1) * 88}%`,
        top: `${4 + seededRand(i + 21) * 92}%`,
        size: 2.5 + seededRand(i + 41) * 2.5,
        duration: 16 + seededRand(i + 61) * 14,
        delay: seededRand(i + 81) * 6,
      })),
    [count],
  );

  if (prefersReducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      aria-hidden
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background:
              'radial-gradient(circle, rgba(212,175,106,0.45) 0%, rgba(212,175,106,0) 72%)',
          }}
          animate={{ opacity: [0.1, 0.42, 0.1], y: [0, -14, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
