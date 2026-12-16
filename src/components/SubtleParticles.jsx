import { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function SubtleParticles({ count = 18 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${8 + Math.random() * 84}%`,
        top: `${5 + Math.random() * 90}%`,
        size: 1 + Math.random() * 2,
        duration: 12 + Math.random() * 18,
        delay: Math.random() * 6,
      })),
    [count],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-champagne/20"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
          }}
          animate={{ opacity: [0.08, 0.35, 0.08], y: [0, -12, 0] }}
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
