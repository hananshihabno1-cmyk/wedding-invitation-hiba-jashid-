import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import {
  Camera,
  DoorOpen,
  Gem,
  Heart,
  Sparkles,
  Utensils,
} from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import { SCHEDULE } from '../utils/constants';

const ICONS = {
  door: DoorOpen,
  rings: Gem,
  sparkles: Sparkles,
  camera: Camera,
  utensils: Utensils,
  heart: Heart,
};

export default function Schedule() {
  const prefersReducedMotion = useReducedMotion();
  const railRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 75%', 'end 70%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.38,
  });

  const progress = prefersReducedMotion ? scrollYProgress : smoothProgress;
  const markerTop = useTransform(progress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="schedule"
      className="relative w-full overflow-hidden bg-surface-burgundy px-4 py-22 sm:px-6 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-2xl">
        <RevealOnScroll className="mb-14 text-center sm:mb-16">
          <p className="font-serif text-[12px] font-medium uppercase tracking-[0.32em] text-gold-light sm:text-[13px]">
            Order of Events
          </p>
          <h2 className="mt-2 font-script text-[clamp(2.9rem,12vw,4.2rem)] leading-tight text-cream">
            Wedding Schedule
          </h2>
          <div
            className="mx-auto mt-3 h-px w-24 bg-gradient-to-r from-transparent via-gold-light/80 to-transparent"
            aria-hidden
          />
          <p className="mt-4 font-serif text-[14.5px] italic text-champagne/82 sm:text-[15.5px]">
            Sample timings — final event schedule will be confirmed closer to the day.
          </p>
        </RevealOnScroll>

        {/* Clean vertical timeline (generous left/right clearance at every mobile width) */}
        <div ref={railRef} className="relative py-2">
          <div
            className="absolute top-0 bottom-0 left-[38%] w-px -translate-x-1/2 bg-gold-light/30 sm:left-[40%]"
            aria-hidden
          />
          <motion.div
            className="absolute top-0 bottom-0 left-[38%] w-[1.5px] -translate-x-1/2 origin-top bg-gradient-to-b from-gold-light to-champagne sm:left-[40%]"
            style={{ scaleY: progress }}
            aria-hidden
          />
          <motion.span
            className="pointer-events-none absolute left-[38%] z-20 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface-burgundy bg-gold-light shadow-[0_0_0_3px_rgba(212,175,106,0.3)] sm:left-[40%]"
            style={{ top: markerTop }}
            aria-hidden
          />

          <ul className="space-y-8 sm:space-y-10">
            {SCHEDULE.map((item, i) => {
              const Icon = ICONS[item.icon] || Sparkles;
              return (
                <li
                  key={item.id}
                  className="relative grid grid-cols-[38%_62%] items-center sm:grid-cols-[40%_60%]"
                >
                  <RevealOnScroll
                    direction="left"
                    delay={Math.min(i * 0.05, 0.25)}
                    className="pr-5 text-right sm:pr-8"
                  >
                    <span className="font-serif text-[17px] font-semibold tracking-[0.04em] text-gold-light tabular-nums sm:text-[22px]">
                      {item.time}
                    </span>
                  </RevealOnScroll>

                  <span
                    className="absolute left-[38%] h-2 w-2 -translate-x-1/2 rounded-full border border-gold-light/85 bg-surface-burgundy sm:left-[40%]"
                    aria-hidden
                  />

                  <RevealOnScroll
                    direction="right"
                    delay={Math.min(i * 0.05 + 0.04, 0.3)}
                    className="flex items-center gap-3 pl-5 sm:gap-4 sm:pl-8"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-light/45 bg-surface-card text-gold-light shadow-sm sm:h-11 sm:w-11">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden />
                    </span>
                    <span className="font-serif text-[17.5px] font-medium leading-snug text-cream sm:text-[20px]">
                      {item.title}
                    </span>
                  </RevealOnScroll>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
