import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import WaxSeal from '../components/WaxSeal';
import { ASSETS, EASE_LUXURY, ENVELOPE } from '../utils/constants';

const TIMING = {
  breakMs: 1550,
  fadeOutMs: 650,
};

const FRAME_RATIO = ENVELOPE.width / ENVELOPE.height;
const FRAME_INV_RATIO = ENVELOPE.height / ENVELOPE.width;

const FRAME = {
  width: `max(100cqw, calc(100cqh * ${FRAME_RATIO}))`,
  height: `max(100cqh, calc(100cqw * ${FRAME_INV_RATIO}))`,
  transformOrigin: `${ENVELOPE.sealX}% ${ENVELOPE.sealY}%`,
};

const SEAL_ANCHOR = {
  left: `${ENVELOPE.sealX}%`,
  top: `${ENVELOPE.sealY}%`,
  width: `${ENVELOPE.sealSize}%`,
  transform: `translate(-50%, -50%) rotate(${ENVELOPE.sealRotate}deg) scaleY(${ENVELOPE.sealScaleY})`,
};

// Restrained golden light motes expanding rapidly from the broken heart seal
const MOTES = [
  { x: -135, y: -165, s: 5, d: 0.04 },
  { x: 118, y: -178, s: 3.5, d: 0.07 },
  { x: -195, y: -50, s: 4, d: 0.06 },
  { x: 200, y: -34, s: 4.5, d: 0.05 },
  { x: -146, y: 128, s: 3.5, d: 0.1 },
  { x: 162, y: 114, s: 4, d: 0.09 },
  { x: -32, y: -215, s: 3, d: 0.06 },
  { x: 40, y: 185, s: 3.5, d: 0.11 },
  { x: -92, y: -104, s: 5.5, d: 0.03 },
  { x: 88, y: -92, s: 5, d: 0.04 },
];

export default function Opening({
  phase,
  onSealTap,
  onPhaseComplete,
}) {
  const prefersReducedMotion = useReducedMotion();
  const showOverlay = phase !== 'complete';
  const isWaiting = phase === 'waiting';
  const isBreaking = phase === 'breaking';

  const handleSealTap = useCallback(() => {
    if (phase === 'waiting') onSealTap();
  }, [phase, onSealTap]);

  // Preserve state machine compatibility if approaching/monogram are ever entered
  useEffect(() => {
    if (phase !== 'approaching') return;
    onPhaseComplete('monogram');
  }, [phase, onPhaseComplete]);

  useEffect(() => {
    if (phase !== 'monogram') return;
    onPhaseComplete('breaking');
  }, [phase, onPhaseComplete]);

  useEffect(() => {
    if (phase !== 'breaking') return;
    const t = setTimeout(() => onPhaseComplete('complete'), TIMING.breakMs);
    return () => clearTimeout(t);
  }, [phase, onPhaseComplete]);

  return (
    <AnimatePresence>
      {showOverlay && (
        <motion.div
          className="fixed inset-0 z-50 overflow-hidden bg-off-black"
          style={{ containerType: 'size', touchAction: 'none' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: TIMING.fadeOutMs / 1000, ease: EASE_LUXURY }}
        >
          <motion.div
            className="absolute left-1/2 top-1/2"
            style={{
              ...FRAME,
              willChange: isBreaking && !prefersReducedMotion ? 'transform' : 'auto',
            }}
            initial={false}
            animate={
              isBreaking && !prefersReducedMotion
                ? { x: '-50%', y: '-50%', scale: 1.14 }
                : { x: '-50%', y: '-50%', scale: 1 }
            }
            transition={{
              duration: TIMING.breakMs / 1000,
              ease: EASE_LUXURY,
            }}
          >
            <img
              src={ASSETS.envelope}
              alt=""
              className="block h-full w-full select-none object-fill"
              draggable={false}
            />

            {/* Static cinematic vignette for depth without GPU filters */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 52% 54%, transparent 34%, rgba(8,3,5,0.42) 72%, rgba(5,2,3,0.72) 100%)',
              }}
            />

            {/* Golden treasure light burst erupting IMMEDIATELY behind the splitting wax halves */}
            {isBreaking && (
              <div
                className="pointer-events-none absolute inset-0 z-[15]"
                aria-hidden
              >
                {/* Rapidly expanding golden conic light rays (pure gradient, zero blur filter) */}
                {!prefersReducedMotion && (
                  <motion.div
                    className="absolute"
                    style={{
                      left: `${ENVELOPE.sealX}%`,
                      top: `${ENVELOPE.sealY}%`,
                      width: '185vmax',
                      height: '185vmax',
                      marginLeft: '-92.5vmax',
                      marginTop: '-92.5vmax',
                      background:
                        'repeating-conic-gradient(from 0deg, rgba(255,234,172,0.32) 0deg 9deg, transparent 9deg 24deg, rgba(242,190,98,0.18) 24deg 31deg, transparent 31deg 48deg)',
                      WebkitMaskImage:
                        'radial-gradient(circle, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.58) 38%, transparent 68%)',
                      maskImage:
                        'radial-gradient(circle, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.58) 38%, transparent 68%)',
                      willChange: 'transform, opacity',
                    }}
                    initial={{ scale: 0.18, opacity: 0.25, rotate: -8 }}
                    animate={{
                      scale: [0.18, 0.95, 1.48],
                      opacity: [0.25, 1, 0.45],
                      rotate: [-8, 14, 28],
                    }}
                    transition={{
                      duration: TIMING.breakMs / 1000,
                      times: [0, 0.42, 1],
                      ease: [0.16, 0.84, 0.32, 1],
                    }}
                  />
                )}

                {/* Brilliant expanding golden treasure bloom */}
                <motion.div
                  className="absolute rounded-full"
                  style={{
                    left: `${ENVELOPE.sealX}%`,
                    top: `${ENVELOPE.sealY}%`,
                    width: '155vmax',
                    height: '155vmax',
                    marginLeft: '-77.5vmax',
                    marginTop: '-77.5vmax',
                    background:
                      'radial-gradient(circle, rgba(255,253,240,1) 0%, rgba(252,218,134,0.96) 15%, rgba(220,152,56,0.68) 32%, rgba(92,26,46,0.25) 56%, transparent 76%)',
                    willChange: 'transform, opacity',
                  }}
                  initial={{ scale: 0.12, opacity: 0.4 }}
                  animate={
                    prefersReducedMotion
                      ? { scale: 1.05, opacity: [0.4, 0.88, 0.45] }
                      : {
                          scale: [0.12, 0.42, 1.08, 1.56],
                          opacity: [0.4, 1, 0.96, 0.88],
                        }
                  }
                  transition={{
                    duration: TIMING.breakMs / 1000,
                    times: prefersReducedMotion ? [0, 0.5, 1] : [0, 0.18, 0.62, 1],
                    ease: [0.16, 0.84, 0.32, 1],
                  }}
                />

                {/* Restrained golden light motes radiating outward immediately */}
                {!prefersReducedMotion &&
                  MOTES.map((mote, i) => (
                    <motion.span
                      key={i}
                      className="absolute rounded-full"
                      style={{
                        left: `${ENVELOPE.sealX}%`,
                        top: `${ENVELOPE.sealY}%`,
                        width: `${mote.s}px`,
                        height: `${mote.s}px`,
                        marginLeft: `${-mote.s / 2}px`,
                        marginTop: `${-mote.s / 2}px`,
                        background:
                          'radial-gradient(circle, #fffaf0 0%, rgba(246,204,112,0.92) 55%, transparent 100%)',
                      }}
                      initial={{ x: 0, y: 0, opacity: 0.2, scale: 0.6 }}
                      animate={{
                        x: mote.x,
                        y: mote.y,
                        opacity: [0.2, 1, 0.78, 0],
                        scale: [0.6, 1.25, 0.65],
                      }}
                      transition={{
                        duration: 1.25,
                        delay: mote.d,
                        times: [0, 0.18, 0.68, 1],
                        ease: EASE_LUXURY,
                      }}
                    />
                  ))}
              </div>
            )}

            {/* Heart-shaped wax seal pinned precisely to the printed flap seal (sharp silhouette in front of burst) */}
            <div className="absolute z-20" style={SEAL_ANCHOR}>
              <WaxSeal
                phase={phase}
                onTap={handleSealTap}
                pulsing={isWaiting && !prefersReducedMotion}
                reducedMotion={!!prefersReducedMotion}
              />
            </div>

            {/* BIG, BOLD, instantly noticeable "TAP HERE" indicator directly beneath the heart seal */}
            <AnimatePresence>
              {isWaiting && (
                <div
                  key="tap-hint"
                  className="pointer-events-none absolute z-30"
                  style={{
                    left: `${ENVELOPE.sealX}%`,
                    top: `${ENVELOPE.sealY + 8.6}%`,
                    transform: 'translateX(-50%)',
                  }}
                >
                  <motion.button
                    type="button"
                    onClick={handleSealTap}
                    aria-label="Tap here to open invitation"
                    className="pointer-events-auto flex cursor-pointer items-center gap-2.5 rounded-full border border-[#f2d086]/70 px-5 py-2.5 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d086]/70"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(46,12,22,0.92) 0%, rgba(18,5,9,0.94) 100%)',
                      boxShadow:
                        '0 6px 24px rgba(0,0,0,0.78), 0 0 22px rgba(235,188,104,0.34), inset 0 1px 0 rgba(255,232,182,0.28)',
                      willChange: 'transform, opacity',
                    }}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1, scale: 1 }
                        : {
                            opacity: [0.92, 1, 0.92],
                            scale: [1, 1.06, 1],
                          }
                    }
                    exit={{
                      opacity: 0,
                      scale: 0.9,
                      transition: { duration: 0.12, ease: 'easeOut' },
                    }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.2 }
                        : {
                            duration: 1.55,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                    }
                  >
                    <motion.span
                      className="block h-2.5 w-2.5 shrink-0 rounded-full bg-[#ffe6a8]"
                      style={{
                        boxShadow: '0 0 10px rgba(255,226,154,0.95)',
                      }}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { scale: [1, 1.38, 1], opacity: [0.75, 1, 0.75] }
                      }
                      transition={{
                        duration: 1.55,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      aria-hidden
                    />
                    <span
                      className="whitespace-nowrap font-serif font-bold uppercase tracking-[0.26em] text-[#fff6e0]"
                      style={{
                        fontSize: 'clamp(0.95rem, 3.2vw, 1.35rem)',
                        lineHeight: 1,
                        textShadow: '0 1px 4px rgba(0,0,0,0.85)',
                      }}
                    >
                      Tap Here
                    </span>
                  </motion.button>
                </div>
              )}
            </AnimatePresence>

            {/* Late screen-flood golden veil for smooth transition into Hero */}
            {isBreaking && (
              <motion.div
                className="pointer-events-none absolute inset-0 z-30"
                style={{
                  background: `radial-gradient(circle at ${ENVELOPE.sealX}% ${ENVELOPE.sealY}%, rgba(255,250,230,0.96) 0%, rgba(244,204,122,0.78) 46%, rgba(42,15,24,0.68) 100%)`,
                  willChange: 'opacity',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0, 0.92] }}
                transition={{
                  duration: TIMING.breakMs / 1000,
                  times: [0, 0.56, 1],
                  ease: EASE_LUXURY,
                }}
                aria-hidden
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


