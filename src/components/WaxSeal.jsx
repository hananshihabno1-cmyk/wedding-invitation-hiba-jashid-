import { motion } from 'framer-motion';
import { ASSETS, EASE_LUXURY } from '../utils/constants';

// Exact complementary jagged seam so both halves interlock seamlessly at rest
const LEFT_HALF =
  'polygon(0% 0%, 51% 0%, 49% 18%, 45% 31%, 52% 45%, 47% 61%, 54% 74%, 49% 88%, 50% 100%, 0% 100%)';
const RIGHT_HALF =
  'polygon(51% 0%, 100% 0%, 100% 100%, 50% 100%, 49% 88%, 54% 74%, 47% 61%, 52% 45%, 45% 31%, 49% 18%)';

const CRACK_PRIMARY = 'M51 12 L49 18 L45 31 L52 45 L47 61 L54 74 L49 88 L50 97';
const CRACK_BRANCH_L = 'M45 31 L36 37 L29 43';
const CRACK_BRANCH_R = 'M52 45 L62 49 L69 56';
const CRACK_BRANCH_BL = 'M47 61 L38 66 L33 72';

const SHARDS = [
  { x: -34, y: -22, r: -48, s: 1.1, d: 0.04, color: '#641727', clip: 'polygon(10% 0%, 92% 18%, 74% 94%, 0% 68%)' },
  { x: 32, y: -26, r: 42, s: 0.92, d: 0.06, color: '#8a283d', clip: 'polygon(22% 0%, 100% 34%, 68% 100%, 0% 62%)' },
  { x: -24, y: 30, r: -34, s: 0.96, d: 0.07, color: '#4d0e1c', clip: 'polygon(0% 24%, 78% 0%, 100% 76%, 28% 100%)' },
  { x: 35, y: 28, r: 50, s: 1.12, d: 0.05, color: '#751c2f', clip: 'polygon(18% 4%, 96% 28%, 82% 96%, 4% 72%)' },
  { x: -12, y: -38, r: -60, s: 0.78, d: 0.08, color: '#9c344a', clip: 'polygon(50% 0%, 100% 42%, 62% 100%, 0% 68%)' },
  { x: 14, y: 38, r: 34, s: 0.84, d: 0.09, color: '#581120', clip: 'polygon(14% 10%, 90% 0%, 72% 100%, 0% 78%)' },
  { x: 5, y: -18, r: 24, s: 0.72, d: 0.06, color: '#b55666', clip: 'polygon(30% 0%, 100% 20%, 80% 100%, 0% 70%)' },
];

export default function WaxSeal({
  phase,
  onTap,
  pulsing = true,
  reducedMotion = false,
}) {
  const isBreaking = phase === 'breaking';
  const isTension = phase === 'monogram';
  const waiting = phase === 'waiting';

  if (phase === 'complete') return null;

  return (
    <button
      type="button"
      aria-label="Tap wax seal to open invitation"
      onClick={onTap}
      disabled={!waiting}
      className="relative block aspect-square w-full cursor-pointer touch-manipulation outline-none focus-visible:ring-2 focus-visible:ring-champagne/45 disabled:cursor-default disabled:pointer-events-none"
    >
      {/* Gentle interactive ripple ring while waiting (single subtle pulse, no blur filter) */}
      {pulsing && waiting && !reducedMotion && (
        <motion.span
          className="pointer-events-none absolute inset-[-10%] rounded-full border border-champagne/35"
          style={{ willChange: 'transform, opacity' }}
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: [0.94, 1.24], opacity: [0.55, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
          aria-hidden
        />
      )}

      {/* Subtle warm ambient halo under waiting seal */}
      {waiting && (
        <span
          className="pointer-events-none absolute inset-[-16%] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(214,162,92,0.2) 0%, rgba(120,28,46,0.1) 46%, transparent 72%)',
          }}
          aria-hidden
        />
      )}

      {/* Soft radial contact shadow (replaces expensive blur-md filter) */}
      <span
        className="pointer-events-none absolute left-1/2 top-[60%] h-[28%] w-[82%] -translate-x-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(8,2,4,0.48) 0%, rgba(8,2,4,0.18) 52%, transparent 76%)',
        }}
        aria-hidden
      />

      {/* Intact heart-shaped wax seal (waiting / approaching / tension beat) */}
      {!isBreaking && (
        <motion.img
          src={ASSETS.seal}
          alt=""
          className="relative z-10 h-full w-full select-none object-contain"
          initial={false}
          animate={
            isTension && !reducedMotion
              ? { scale: 0.975 }
              : { scale: 1 }
          }
          transition={{ duration: 0.45, ease: EASE_LUXURY }}
          draggable={false}
        />
      )}

      {/* Subtle initial fissure gleam during brief tension beat right before crack opens */}
      {isTension && !reducedMotion && (
        <svg
          className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
          viewBox="0 0 100 100"
          aria-hidden
        >
          <motion.path
            d={CRACK_PRIMARY}
            fill="none"
            stroke="#1b0409"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.9 }}
            animate={{ pathLength: 0.52, opacity: 0.95 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
          <motion.path
            d={CRACK_PRIMARY}
            fill="none"
            stroke="#ffe6ad"
            strokeWidth="0.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 0.48, opacity: 0.85 }}
            transition={{ duration: 0.48, delay: 0.08, ease: 'easeOut' }}
          />
        </svg>
      )}

      {isBreaking && (
        <>
          {/* Bright golden inner glow shining directly out from the split seam */}
          <motion.span
            className="pointer-events-none absolute inset-[-24%] z-[5] rounded-full"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: [0, 0.95, 1, 0.6],
              scale: [0.6, 1.05, 1.35, 1.7],
            }}
            transition={{
              duration: reducedMotion ? 0.65 : 1.7,
              times: [0, 0.18, 0.55, 1],
              ease: EASE_LUXURY,
            }}
            style={{
              background:
                'radial-gradient(circle, rgba(255,248,220,0.95) 0%, rgba(244,200,110,0.78) 26%, rgba(196,128,44,0.34) 52%, transparent 72%)',
            }}
            aria-hidden
          />

          {/* Solid interlocking left heart-wax half: recoil → crack → shear apart → late fade */}
          <motion.img
            src={ASSETS.seal}
            alt=""
            className="absolute inset-0 z-10 h-full w-full select-none object-contain"
            style={{
              clipPath: LEFT_HALF,
              transformOrigin: '46% 58%',
              willChange: 'transform, opacity',
            }}
            initial={{ x: 0, y: 0, rotate: 0, scale: 0.975, opacity: 1 }}
            animate={
              reducedMotion
                ? { x: -20, opacity: [1, 1, 0] }
                : {
                    scale: [0.99, 1, 0.98, 0.94],
                    x: [0, -8, -46, -80],
                    y: [0, -1, -6, 18],
                    rotate: [0, -4, -16, -28],
                    opacity: [1, 1, 1, 0],
                  }
            }
            transition={{
              duration: reducedMotion ? 0.75 : 1.48,
              times: reducedMotion ? [0, 0.55, 1] : [0, 0.08, 0.46, 1],
              ease: EASE_LUXURY,
            }}
            draggable={false}
          />

          {/* Solid interlocking right heart-wax half: recoil → crack → shear apart → late fade */}
          <motion.img
            src={ASSETS.seal}
            alt=""
            className="absolute inset-0 z-10 h-full w-full select-none object-contain"
            style={{
              clipPath: RIGHT_HALF,
              transformOrigin: '54% 58%',
              willChange: 'transform, opacity',
            }}
            initial={{ x: 0, y: 0, rotate: 0, scale: 0.975, opacity: 1 }}
            animate={
              reducedMotion
                ? { x: 20, opacity: [1, 1, 0] }
                : {
                    scale: [0.99, 1, 0.98, 0.94],
                    x: [0, 8, 48, 84],
                    y: [0, -1, -3, 20],
                    rotate: [0, 4, 17, 30],
                    opacity: [1, 1, 1, 0],
                  }
            }
            transition={{
              duration: reducedMotion ? 0.75 : 1.48,
              times: reducedMotion ? [0, 0.55, 1] : [0, 0.08, 0.46, 1],
              ease: EASE_LUXURY,
            }}
            draggable={false}
          />

          {/* Multi-layered fracture crack with golden light seeping through */}
          {!reducedMotion && (
            <svg
              className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
              viewBox="0 0 100 100"
              aria-hidden
            >
              {/* Dark recessed wax fracture */}
              <motion.path
                d={CRACK_PRIMARY}
                fill="none"
                stroke="#1c050a"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0.25, opacity: 1 }}
                animate={{ pathLength: 1, opacity: [1, 0.9, 0] }}
                transition={{
                  duration: 0.58,
                  times: [0, 0.45, 1],
                  ease: 'easeOut',
                }}
              />
              {/* Bright treasure gold seeping along the fissure */}
              <motion.path
                d={CRACK_PRIMARY}
                fill="none"
                stroke="#fff0c4"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0.25, opacity: 1 }}
                animate={{ pathLength: 1, opacity: [1, 1, 0] }}
                transition={{
                  duration: 0.65,
                  times: [0, 0.48, 1],
                  ease: 'easeOut',
                }}
              />
              {/* Secondary hairline cracks */}
              <motion.path
                d={CRACK_BRANCH_L}
                fill="none"
                stroke="#2b0810"
                strokeWidth="1.05"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 0.9, 0] }}
                transition={{ duration: 0.58, delay: 0.06, ease: 'easeOut' }}
              />
              <motion.path
                d={CRACK_BRANCH_R}
                fill="none"
                stroke="#2b0810"
                strokeWidth="1.05"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 0.9, 0] }}
                transition={{ duration: 0.58, delay: 0.08, ease: 'easeOut' }}
              />
              <motion.path
                d={CRACK_BRANCH_BL}
                fill="none"
                stroke="#2b0810"
                strokeWidth="0.95"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 0.8, 0] }}
                transition={{ duration: 0.52, delay: 0.1, ease: 'easeOut' }}
              />
            </svg>
          )}

          {/* Irregular polygonal crimson wax chips snapping outward */}
          {!reducedMotion &&
            SHARDS.map((shard, i) => (
              <motion.span
                key={i}
                className="pointer-events-none absolute left-1/2 top-1/2 z-20"
                style={{
                  width: `${6 * shard.s}px`,
                  height: `${5 * shard.s}px`,
                  background: shard.color,
                  clipPath: shard.clip,
                  marginLeft: `-${3 * shard.s}px`,
                  marginTop: `-${2.5 * shard.s}px`,
                }}
                initial={{ x: 0, y: 0, opacity: 0, rotate: 0, scale: 0.6 }}
                animate={{
                  x: [0, shard.x * 0.72, shard.x],
                  y: [0, shard.y * 0.62, shard.y + 12],
                  opacity: [0, 0.98, 0.9, 0],
                  rotate: [0, shard.r * 0.6, shard.r],
                  scale: [0.6, 1, 0.8],
                }}
                transition={{
                  duration: 1.05,
                  delay: shard.d,
                  times: [0, 0.28, 0.72, 1],
                  ease: [0.16, 0.84, 0.32, 1],
                }}
                aria-hidden
              />
            ))}
        </>
      )}
    </button>
  );
}

