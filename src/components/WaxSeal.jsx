import { motion } from 'framer-motion';
import { ASSETS } from '../utils/constants';

export default function WaxSeal({
  phase,
  onTap,
  pulsing = true,
}) {
  const isBreaking = phase === 'breaking';

  if (phase === 'complete') return null;

  return (
    <motion.button
      type="button"
      aria-label="Open wax seal"
      onClick={onTap}
      disabled={phase !== 'waiting'}
      className="relative z-20 touch-manipulation outline-none focus-visible:ring-2 focus-visible:ring-champagne/40 rounded-full disabled:pointer-events-none"
      style={{ width: 'clamp(88px, 22vw, 140px)', height: 'clamp(88px, 22vw, 140px)' }}
      initial={false}
      animate={
        isBreaking
          ? { scale: 1.35, opacity: 0, rotate: 6 }
          : { scale: 1, opacity: 1, rotate: 0 }
      }
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {pulsing && phase === 'waiting' && (
        <motion.span
          className="absolute inset-[-18%] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(180,60,90,0.45) 0%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.65, 0.35] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {isBreaking && (
        <motion.span
          className="absolute inset-[-40%] rounded-full pointer-events-none"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0, 0.9, 0], scale: [0.6, 1.8, 2.2] }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          style={{
            background:
              'radial-gradient(circle, rgba(220,180,120,0.5) 0%, rgba(92,26,46,0.3) 40%, transparent 70%)',
          }}
        />
      )}

      <motion.img
        src={ASSETS.seal}
        alt=""
        className="relative z-10 h-full w-full object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
        animate={
          phase === 'waiting'
            ? { scale: [1, 1.02, 1] }
            : {}
        }
        transition={
          phase === 'waiting'
            ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
            : {}
        }
        draggable={false}
      />

      {isBreaking && (
        <>
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute left-1/2 top-1/2 h-1 w-8 origin-left bg-burgundy/80 rounded-full"
              style={{ rotate: -30 + i * 30 }}
              initial={{ scaleX: 0, opacity: 0.8 }}
              animate={{ scaleX: 1.2, opacity: 0, x: 20 + i * 8 }}
              transition={{ duration: 0.7, delay: 0.05 * i }}
            />
          ))}
        </>
      )}
    </motion.button>
  );
}
