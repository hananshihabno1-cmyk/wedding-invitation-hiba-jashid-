import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function seededRand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Whisper-light warm gold shimmer motes drifting subtly over the cream canvas.
 */
export default function SubtleParticles({ count = 12 }) {
  const prefersReducedMotion = useReducedMotion();

  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${6 + seededRand(i + 1) * 88}%`,
        top: `${4 + seededRand(i + 21) * 92}%`,
        size: 2.5 + seededRand(i + 41) * 3,
        duration: 14 + seededRand(i + 61) * 14,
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
              'radial-gradient(circle, rgba(184,144,77,0.42) 0%, rgba(184,144,77,0) 72%)',
          }}
          animate={{ opacity: [0.15, 0.55, 0.15], y: [0, -14, 0] }}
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
