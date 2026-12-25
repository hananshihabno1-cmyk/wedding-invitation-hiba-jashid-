import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ScrollIndicator from '../components/ScrollIndicator';
import {
  ASSETS,
  COUPLE,
  EASE_LUXURY,
  QUOTE,
  SEAL_OPEN_FALLBACK_SEC,
  WEDDING_DISPLAY,
} from '../utils/constants';

/**
 * Hero entrance synchronizes with the remaining duration of seal-open.mp3
 * without restarting audio or creating any duplicate playback.
 */
function buildRevealScale(sealTiming) {
  const totalSec = sealTiming?.durationSec || SEAL_OPEN_FALLBACK_SEC;
  if (!sealTiming?.startedAtMs) {
    // Fallback when opening was bypassed or audio failed
    return Math.max(3.6, Math.min(5.8, totalSec - 2.2));
  }
  const elapsedSec = Math.max(0, (performance.now() - sealTiming.startedAtMs) / 1000);
  const remaining = totalSec - elapsedSec;
  // Clamp gracefully so reveal feels lush even on fast or slow hardware
  return Math.max(2.6, Math.min(6.4, remaining > 0.8 ? remaining : 4.2));
}

export default function Hero({ visible, sealTiming }) {
  const prefersReducedMotion = useReducedMotion();

  const span = useMemo(() => buildRevealScale(sealTiming), [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  // Normalized checkpoints spanning 0% → 100% of remaining seal-open.mp3 duration
  const at = (fraction) => (prefersReducedMotion ? 0 : +(span * fraction).toFixed(2));
  const dur = (fraction) => (prefersReducedMotion ? 0.35 : Math.max(0.75, +(span * fraction).toFixed(2)));

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden bg-[#faf3eb] px-4 pt-8 pb-6 sm:px-6 sm:pt-10 sm:pb-8"
    >
      {/* Ornate golden & floral watercolor archway framing the entire Hero */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden px-1 py-2 sm:py-3"
        initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.03 }}
        animate={visible ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: dur(0.32), ease: EASE_LUXURY }}
        aria-hidden
      >
        <img
          src={ASSETS.heroArch}
          alt=""
          draggable={false}
          className="h-full w-full max-w-[520px] object-contain object-center"
        />
      </motion.div>

      {/* Soft cream radial veil in upper interior for guaranteed text legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 52% at 50% 42%, rgba(250,243,235,0.68) 0%, rgba(250,243,235,0.2) 65%, transparent 100%)',
        }}
        aria-hidden
      />

      {/* Main Centered Typography Stack seated cleanly inside the Mughal gold arch */}
      <div className="relative z-10 flex w-full max-w-[330px] flex-1 flex-col items-center justify-center pt-[108px] pb-3 text-center sm:max-w-[360px] sm:pt-[96px] sm:pb-2">
        {/* Top required heading */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: dur(0.22), delay: at(0.04), ease: EASE_LUXURY }}
          className="max-w-[205px] font-serif text-[10.5px] font-semibold uppercase leading-snug tracking-[0.16em] text-[#6b3a3e] sm:max-w-[225px] sm:text-[11px] sm:tracking-[0.18em]"
        >
          {WEDDING_DISPLAY.heroHeading}
        </motion.p>

        {/* Fine antique-gold hairline ornament */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={visible ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ duration: dur(0.2), delay: at(0.14), ease: EASE_LUXURY }}
          className="my-2.5 h-px w-16 bg-gradient-to-r from-transparent via-[#b8904d]/75 to-transparent sm:my-2.5 sm:w-20"
          aria-hidden
        />

        {/* Bride's Name */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: dur(0.26), delay: at(0.2), ease: EASE_LUXURY }}
          className="space-y-0"
        >
          <h1 className="font-script text-[clamp(2.9rem,12vw,3.8rem)] leading-[1.02] text-[#4a1723]">
            {COUPLE.bride.first}
          </h1>
          <p className="font-serif text-[10.5px] font-medium uppercase tracking-[0.3em] text-[#7c5347] sm:text-[11.5px]">
            {COUPLE.bride.last}
          </p>
        </motion.div>

        {/* Elegant Ampersand */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
          animate={visible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: dur(0.22), delay: at(0.34), ease: EASE_LUXURY }}
          className="my-0.5 font-script text-[clamp(1.7rem,6.5vw,2.2rem)] leading-none text-[#b8904d]"
          aria-label="and"
        >
          &amp;
        </motion.p>

        {/* Groom's Name */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: dur(0.26), delay: at(0.42), ease: EASE_LUXURY }}
          className="space-y-0"
        >
          <p className="font-script text-[clamp(2.9rem,12vw,3.8rem)] leading-[1.02] text-[#4a1723]">
            {COUPLE.groom.first}
          </p>
          <p className="font-serif text-[10.5px] font-medium uppercase tracking-[0.28em] text-[#7c5347] sm:text-[11.5px]">
            {COUPLE.groom.last}
          </p>
        </motion.div>

        {/* Existing romantic quote (preserved verbatim) */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: dur(0.24), delay: at(0.56), ease: EASE_LUXURY }}
          className="mt-3 max-w-[230px] font-serif text-[14px] italic leading-relaxed text-[#6b3a3e]/90 sm:mt-3 sm:max-w-[255px] sm:text-[15.5px]"
        >
          &ldquo;{QUOTE}&rdquo;
        </motion.p>

        {/* Hand-drawn romantic couple illustration */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
          animate={visible ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: dur(0.28), delay: at(0.68), ease: EASE_LUXURY }}
          className="mt-2 flex w-full justify-center"
        >
          <img
            src={ASSETS.heroCouple}
            alt="Hand-drawn illustration of bride and groom"
            draggable={false}
            className="h-auto w-[155px] max-w-[50vw] select-none object-contain sm:w-[168px]"
          />
        </motion.div>
      </div>

      {/* Bottom Scroll-Down Indicator finishes right as seal-open.mp3 completes */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: dur(0.22), delay: at(0.84), ease: EASE_LUXURY }}
        className="relative z-10 pt-3 pb-2"
      >
        <ScrollIndicator />
      </motion.div>
    </section>
  );
}
