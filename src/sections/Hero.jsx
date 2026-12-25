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
    return Math.max(3.6, Math.min(5.8, totalSec - 2.2));
  }
  const elapsedSec = Math.max(0, (performance.now() - sealTiming.startedAtMs) / 1000);
  const remaining = totalSec - elapsedSec;
  return Math.max(2.6, Math.min(6.4, remaining > 0.8 ? remaining : 4.2));
}

export default function Hero({ visible, sealTiming }) {
  const prefersReducedMotion = useReducedMotion();

  const span = useMemo(() => buildRevealScale(sealTiming), [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  const at = (fraction) => (prefersReducedMotion ? 0 : +(span * fraction).toFixed(2));
  const dur = (fraction) =>
    prefersReducedMotion ? 0.35 : Math.max(0.75, +(span * fraction).toFixed(2));

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-surface-deep px-3 pt-6 pb-20 sm:px-6 sm:pt-8 sm:pb-16"
    >
      {/* Rich velvety burgundy radial glow behind the Mughal arch */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 62% at 50% 45%, rgba(108,32,54,0.48) 0%, rgba(43,15,24,0.12) 60%, rgba(18,6,10,0.45) 100%)',
        }}
        aria-hidden
      />

      {/* Arch + content share one anchored frame so decorations never drift across text */}
      <div className="relative z-10 flex w-full max-w-[390px] flex-col items-center sm:max-w-[440px]">
        {/* Strategic Mughal gold archway framing the Hero content */}
        <motion.img
          src={ASSETS.heroArch}
          alt=""
          draggable={false}
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.02 }}
          animate={visible ? { opacity: 0.78, scale: 1 } : {}}
          transition={{ duration: dur(0.32), ease: EASE_LUXURY }}
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain object-center"
          aria-hidden
        />

        {/* Soft velvet center scrim guarantees crisp text legibility inside the arch */}
        <div
          className="pointer-events-none absolute inset-[12%_14%_20%_14%] rounded-t-[999px]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 46%, rgba(43,15,24,0.68) 0%, rgba(43,15,24,0.18) 70%, transparent 100%)',
          }}
          aria-hidden
        />

        {/* Main centered stack seated cleanly below the upper filigree curve and above bottom roses */}
        <div className="relative z-10 flex w-full flex-col items-center px-10 pt-[128px] pb-[78px] text-center sm:px-12 sm:pt-[152px] sm:pb-[92px]">
          {/* Top required heading */}
          <motion.p
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: dur(0.22), delay: at(0.04), ease: EASE_LUXURY }}
            className="max-w-[205px] font-serif text-[11px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-champagne sm:max-w-[240px] sm:text-[12px] sm:tracking-[0.18em]"
          >
            {WEDDING_DISPLAY.heroHeading}
          </motion.p>

          {/* Fine antique-gold hairline ornament */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={visible ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: dur(0.2), delay: at(0.14), ease: EASE_LUXURY }}
            className="my-2.5 h-px w-16 bg-gradient-to-r from-transparent via-gold-light/85 to-transparent sm:my-3 sm:w-20"
            aria-hidden
          />

          {/* Bride's Name */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: dur(0.26), delay: at(0.2), ease: EASE_LUXURY }}
          >
            <h1 className="font-script text-[clamp(2.9rem,11.5vw,3.9rem)] leading-[1.03] text-cream drop-shadow-[0_2px_10px_rgba(13,8,9,0.5)]">
              {COUPLE.bride.first}
            </h1>
            <p className="mt-0.5 font-serif text-[12px] font-medium uppercase tracking-[0.26em] text-champagne/90 sm:text-[13px]">
              {COUPLE.bride.last}
            </p>
          </motion.div>

          {/* Elegant Ampersand */}
          <motion.p
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
            animate={visible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: dur(0.22), delay: at(0.34), ease: EASE_LUXURY }}
            className="my-0.5 font-script text-[clamp(1.7rem,6.5vw,2.2rem)] leading-none text-gold-light"
            aria-label="and"
          >
            &amp;
          </motion.p>

          {/* Groom's Name */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: dur(0.26), delay: at(0.42), ease: EASE_LUXURY }}
          >
            <p className="font-script text-[clamp(2.9rem,11.5vw,3.9rem)] leading-[1.03] text-cream drop-shadow-[0_2px_10px_rgba(13,8,9,0.5)]">
              {COUPLE.groom.first}
            </p>
            <p className="mt-0.5 font-serif text-[12px] font-medium uppercase tracking-[0.24em] text-champagne/90 sm:text-[13px]">
              {COUPLE.groom.last}
            </p>
          </motion.div>

          {/* Existing romantic quote (preserved verbatim) */}
          <motion.p
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: dur(0.24), delay: at(0.56), ease: EASE_LUXURY }}
            className="mt-3 max-w-[235px] font-serif text-[15px] italic leading-relaxed text-champagne sm:max-w-[260px] sm:text-[16.5px]"
          >
            &ldquo;{QUOTE}&rdquo;
          </motion.p>

          {/* Minimal faceless bride & groom illustration (suit/tuxedo + white wedding gown) */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
            animate={visible ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: dur(0.28), delay: at(0.68), ease: EASE_LUXURY }}
            className="mt-3.5 flex w-full justify-center sm:mt-4"
          >
            <img
              src={ASSETS.heroCouple}
              alt="Minimal faceless illustration of bride in white wedding gown and groom in formal tuxedo"
              draggable={false}
              className="h-auto w-[142px] max-w-[44vw] select-none object-contain drop-shadow-[0_12px_26px_rgba(13,8,9,0.45)] sm:w-[162px]"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll-Down Indicator placed cleanly BELOW the archway frame & flowers, centered, clear of floating buttons */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: dur(0.22), delay: at(0.84), ease: EASE_LUXURY }}
        className="relative z-10 mt-5 flex w-full justify-center sm:mt-6"
      >
        <ScrollIndicator />
      </motion.div>
    </section>
  );
}
