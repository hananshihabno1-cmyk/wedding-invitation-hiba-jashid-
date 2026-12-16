import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import Countdown from './Countdown';
import { COUPLE, QUOTE } from '../utils/constants';

export default function Hero({ visible }) {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 py-16 overflow-hidden"
    >
      <motion.div
        className="absolute top-6 left-6 z-10"
        initial={{ opacity: 0 }}
        animate={visible ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <div
          className="w-12 h-12 border border-champagne/30 flex items-center justify-center font-serif text-lg tracking-widest text-champagne"
          aria-label="HJ logo placeholder"
        >
          HJ
        </div>
      </motion.div>

      <motion.div
        className="absolute top-8 right-1/2 translate-x-1/2 sm:right-8 sm:translate-x-0"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={visible ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <Heart
          className="w-4 h-4 text-red-700/90 fill-red-800/80"
          strokeWidth={1}
          aria-hidden
        />
      </motion.div>

      <div className="relative w-full max-w-lg mx-auto text-center z-10">
        <span
          className="pointer-events-none absolute -top-8 -right-4 font-serif text-[clamp(5rem,22vw,9rem)] leading-none text-cream/[0.04] select-none"
          aria-hidden
        >
          H
        </span>
        <span
          className="pointer-events-none absolute bottom-12 -left-6 font-serif text-[clamp(4rem,18vw,7rem)] leading-none text-cream/[0.04] select-none"
          aria-hidden
        >
          &
        </span>
        <span
          className="pointer-events-none absolute -bottom-4 -right-2 font-serif text-[clamp(5rem,22vw,9rem)] leading-none text-cream/[0.04] select-none"
          aria-hidden
        >
          J
        </span>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          <div className="space-y-1">
            <h1 className="font-serif text-4xl sm:text-5xl tracking-[0.35em] uppercase text-cream">
              {COUPLE.bride.first}
            </h1>
            <p className="font-serif text-sm tracking-[0.4em] uppercase text-luxury-muted">
              {COUPLE.bride.last}
            </p>
          </div>

          <p className="font-script text-3xl sm:text-4xl text-champagne/90">&</p>

          <div className="space-y-1">
            <h1 className="font-serif text-4xl sm:text-5xl tracking-[0.35em] uppercase text-cream">
              {COUPLE.groom.first}
            </h1>
            <p className="font-serif text-sm tracking-[0.4em] uppercase text-luxury-muted">
              {COUPLE.groom.last}
            </p>
          </div>

          <p className="font-serif italic text-base sm:text-lg text-champagne/70 max-w-xs mx-auto leading-relaxed pt-4">
            &ldquo;{QUOTE}&rdquo;
          </p>

          <p className="font-serif text-lg tracking-[0.5em] text-cream/90 pt-2">
            21 &bull; 05 &bull; 2026
          </p>

          <div className="pt-6">
            <Countdown />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
