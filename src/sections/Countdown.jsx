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
    <div className="flex min-w-[3.4rem] flex-col items-center sm:min-w-[4.8rem]">
      <div className="relative flex h-[2.7rem] items-center justify-center overflow-hidden sm:h-[3.5rem]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            className="font-serif text-[clamp(2rem,8.5vw,3.25rem)] font-medium leading-none text-[#4a1723] tabular-nums"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: prefersReducedMotion ? 0.15 : 0.34, ease: EASE_LUXURY }}
          >
            {pad(value, minDigits)}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1.5 font-serif text-[11px] font-medium uppercase tracking-[0.2em] text-[#7c5347] sm:text-xs sm:tracking-[0.24em]">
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
      <div className="mx-auto max-w-md rounded-2xl border border-[#b8904d]/35 bg-[#fffcf7]/75 px-6 py-8 text-center shadow-[0_10px_32px_rgba(74,23,35,0.06)]">
        <p className="font-script text-3xl text-[#5c1a2e] sm:text-4xl">
          Alhamdulillah
        </p>
        <p className="mt-2 font-serif text-base italic text-[#6b3a3e] sm:text-lg">
          Our wedding celebration has begun—thank you for sharing in our joy.
        </p>
      </div>
    );
  }

  return (
    <div className="relative mx-auto inline-flex w-full max-w-[440px] flex-col items-center rounded-2xl border border-[#b8904d]/35 bg-[#fffcf7]/65 px-4 py-7 shadow-[0_12px_34px_rgba(74,23,35,0.06)] sm:px-8 sm:py-9">
      {/* Subtle inner vintage double-border accent */}
      <span
        className="pointer-events-none absolute inset-1.5 rounded-[12px] border border-[#5c1a2e]/12"
        aria-hidden
      />

      <div className="relative z-10 flex w-full items-center justify-center gap-1 sm:gap-2.5">
        <Unit value={time.days} label="Days" minDigits={time.days >= 100 ? 3 : 2} />
        <span className="-mt-6 font-serif text-xl text-[#b8904d]/75 sm:-mt-7 sm:text-2xl" aria-hidden>
          :
        </span>
        <Unit value={time.hours} label="Hours" />
        <span className="-mt-6 font-serif text-xl text-[#b8904d]/75 sm:-mt-7 sm:text-2xl" aria-hidden>
          :
        </span>
        <Unit value={time.minutes} label="Minutes" />
        <span className="-mt-6 font-serif text-xl text-[#b8904d]/75 sm:-mt-7 sm:text-2xl" aria-hidden>
          :
        </span>
        <Unit value={time.seconds} label="Seconds" />
      </div>
    </div>
  );
}
