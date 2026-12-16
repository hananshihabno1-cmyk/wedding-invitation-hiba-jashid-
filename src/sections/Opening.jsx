import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WaxSeal from '../components/WaxSeal';
import { ASSETS, EASE_LUXURY } from '../utils/constants';

const TIMING = {
  approachMs: 2800,
  monogramMs: 2200,
  breakMs: 1200,
  fadeOutMs: 900,
};

export default function Opening({
  phase,
  onSealTap,
  onPhaseComplete,
}) {
  const showOverlay = phase !== 'complete';
  const showMonogram = phase === 'monogram' || phase === 'breaking';
  const isApproaching = phase === 'approaching' || phase === 'monogram' || phase === 'breaking';

  const handleSealTap = useCallback(() => {
    if (phase === 'waiting') onSealTap();
  }, [phase, onSealTap]);

  useEffect(() => {
    if (phase !== 'approaching') return;
    const t = setTimeout(() => onPhaseComplete('monogram'), TIMING.approachMs);
    return () => clearTimeout(t);
  }, [phase, onPhaseComplete]);

  useEffect(() => {
    if (phase !== 'monogram') return;
    const t = setTimeout(() => onPhaseComplete('breaking'), TIMING.monogramMs);
    return () => clearTimeout(t);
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
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: TIMING.fadeOutMs / 1000, ease: EASE_LUXURY }}
        >
          <motion.div
            className="absolute inset-0 will-change-transform"
            animate={
              isApproaching
                ? {
                    scale: 1.18,
                    y: '-6%',
                    filter: 'brightness(1.05)',
                  }
                : { scale: 1, y: 0, filter: 'brightness(1)' }
            }
            transition={{ duration: TIMING.approachMs / 1000, ease: EASE_LUXURY }}
          >
            <img
              src={ASSETS.envelope}
              alt=""
              className="h-full w-full object-cover object-center"
              draggable={false}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 50% 40% at 50% 55%, rgba(120,40,60,0.25) 0%, transparent 65%)',
              }}
            />
          </motion.div>

          {isApproaching && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
              style={{
                background:
                  'radial-gradient(circle at 50% 52%, rgba(200,160,100,0.12) 0%, transparent 45%)',
              }}
            />
          )}

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {showMonogram && (
              <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
                aria-hidden
              >
                <motion.span
                  className="font-serif font-light text-champagne/25 select-none"
                  style={{ fontSize: 'clamp(6rem, 28vw, 14rem)', letterSpacing: '0.05em' }}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 0.55, x: -48 }}
                  transition={{ duration: 1.4, ease: EASE_LUXURY }}
                >
                  H
                </motion.span>
                <motion.span
                  className="font-serif font-light text-champagne/25 select-none"
                  style={{ fontSize: 'clamp(6rem, 28vw, 14rem)', letterSpacing: '0.05em' }}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 0.55, x: 48 }}
                  transition={{ duration: 1.4, ease: EASE_LUXURY }}
                >
                  J
                </motion.span>
              </div>
            )}

            <motion.div
              className="relative z-20 flex items-center justify-center"
              animate={
                isApproaching
                  ? { scale: 1.35, y: '-2%' }
                  : { scale: 1, y: 0 }
              }
              transition={{ duration: TIMING.approachMs / 1000, ease: EASE_LUXURY }}
              style={{ marginTop: 'clamp(2vh, 8vh, 12vh)' }}
            >
              <WaxSeal phase={phase} onTap={handleSealTap} pulsing={phase === 'waiting'} />
            </motion.div>
          </div>

          <motion.div
            className="absolute inset-0 bg-off-black pointer-events-none"
            initial={{ opacity: 0 }}
            animate={phase === 'breaking' ? { opacity: 0.15 } : { opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
