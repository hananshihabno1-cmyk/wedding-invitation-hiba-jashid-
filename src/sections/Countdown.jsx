import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_DATE } from '../utils/constants';

function getTimeLeft() {
  const diff = WEDDING_DATE.getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

function Unit({ value, label }) {
  return (
    <div className="flex flex-col items-center min-w-[3.5rem] sm:min-w-[4.5rem]">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          className="font-serif text-2xl sm:text-3xl text-champagne/40 tabular-nums"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {pad(value)}
        </motion.span>
      </AnimatePresence>
      <span className="text-[9px] tracking-[0.3em] uppercase text-champagne/30 mt-1">
        {label}
      </span>
    </div>
  );
}

export default function Countdown() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="inline-block border border-champagne/25 px-6 py-5 sm:px-10 sm:py-6">
      <p className="font-script text-xl text-champagne/60 mb-1">the</p>
      <p className="font-serif text-xs sm:text-sm tracking-[0.45em] uppercase text-cream mb-4">
        Countdown
      </p>
      <div className="flex items-center justify-center gap-2 sm:gap-4">
        <Unit value={time.days} label="Days" />
        <span className="text-champagne/25 pb-4 font-serif">:</span>
        <Unit value={time.hours} label="Hrs" />
        <span className="text-champagne/25 pb-4 font-serif">:</span>
        <Unit value={time.minutes} label="Min" />
        <span className="text-champagne/25 pb-4 font-serif">:</span>
        <Unit value={time.seconds} label="Sec" />
      </div>
    </div>
  );
}
