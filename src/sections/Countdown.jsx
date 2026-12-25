import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { EASE_LUXURY, WEDDING_DATE } from '../utils/constants';

function getTimeLeft() {
  const diff = WEDDING_DATE.getTime() - Date.now();
  if (diff <= 0) {
    return { finished: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    finished: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n, minDigits = 2) {
  return String(n).padStart(minDigits, '0');
}

function Unit({ value, label, minDigits = 2 }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex min-w-[3.7rem] flex-col items-center sm:min-w-[5.2rem]">
      <div className="relative flex h-[3.1rem] items-center justify-center overflow-hidden sm:h-[3.9rem]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            className="font-serif text-[clamp(2.25rem,9vw,3.6rem)] font-medium leading-none text-cream tabular-nums"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: prefersReducedMotion ? 0.15 : 0.34, ease: EASE_LUXURY }}
          >
            {pad(value, minDigits)}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 font-serif text-[12px] font-medium uppercase tracking-[0.2em] text-gold-light sm:text-[13px] sm:tracking-[0.24em]">
        {label}
      </span>
    </div>
  );
}

/**
 * Single live countdown implementation across the entire website.
 */
export default function Countdown() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    if (time.finished) return undefined;
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, [time.finished]);

  if (time.finished) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-gold-light/40 bg-surface-card/85 px-7 py-9 text-center shadow-[0_14px_38px_rgba(13,8,9,0.4)]">
        <p className="font-script text-4xl text-gold-light sm:text-5xl">
          Alhamdulillah
        </p>
        <p className="mt-3 font-serif text-lg italic leading-relaxed text-champagne">
          Our wedding celebration has begun—thank you for sharing in our joy.
        </p>
      </div>
    );
  }

  return (
    <div className="relative mx-auto inline-flex w-full max-w-[490px] flex-col items-center rounded-2xl border border-gold-light/40 bg-surface-card/75 px-4 py-8 shadow-[0_16px_42px_rgba(13,8,9,0.38)] sm:px-9 sm:py-10">
      <span
        className="pointer-events-none absolute inset-1.5 rounded-[12px] border border-gold-light/18"
        aria-hidden
      />

      <div className="relative z-10 flex w-full items-center justify-center gap-1 sm:gap-2.5">
        <Unit value={time.days} label="Days" minDigits={time.days >= 100 ? 3 : 2} />
        <span className="-mt-7 font-serif text-2xl text-gold-light/70 sm:-mt-8 sm:text-3xl" aria-hidden>
          :
        </span>
        <Unit value={time.hours} label="Hours" />
        <span className="-mt-7 font-serif text-2xl text-gold-light/70 sm:-mt-8 sm:text-3xl" aria-hidden>
          :
        </span>
        <Unit value={time.minutes} label="Minutes" />
        <span className="-mt-7 font-serif text-2xl text-gold-light/70 sm:-mt-8 sm:text-3xl" aria-hidden>
          :
        </span>
        <Unit value={time.seconds} label="Seconds" />
      </div>
    </div>
  );
}
