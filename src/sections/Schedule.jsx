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
import FloralDecor from '../components/FloralDecor';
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
      className="relative w-full overflow-hidden bg-[#f1dfd6] px-4 py-20 sm:px-6 sm:py-28"
    >
      <FloralDecor position="bottom-left" className="w-24 opacity-45 sm:w-36 sm:opacity-60" />

      <div className="relative z-10 mx-auto max-w-xl">
        <RevealOnScroll className="mb-14 text-center sm:mb-16">
          <p className="font-serif text-[11px] font-medium uppercase tracking-[0.34em] text-[#7c5347] sm:text-xs">
            Order of Events
          </p>
          <h2 className="mt-2 font-script text-[clamp(2.7rem,11vw,3.8rem)] leading-tight text-[#4a1723]">
            Wedding Schedule
          </h2>
          <div
            className="mx-auto mt-3 h-px w-20 bg-gradient-to-r from-transparent via-[#b8904d]/75 to-transparent"
            aria-hidden
          />
          <p className="mt-3 font-serif text-xs italic text-[#7c5347]/85 sm:text-sm">
            Sample timings — final event schedule will be confirmed closer to the day.
          </p>
        </RevealOnScroll>

        {/* Elegant vertical timeline matching reference rhythm (time left, event right) */}
        <div ref={railRef} className="relative py-2">
          {/* Base rail */}
          <div
            className="absolute top-0 bottom-0 left-[38%] w-px -translate-x-1/2 bg-[#b8904d]/35 sm:left-[40%]"
            aria-hidden
          />
          {/* Scroll fill */}
          <motion.div
            className="absolute top-0 bottom-0 left-[38%] w-[1.5px] -translate-x-1/2 origin-top bg-gradient-to-b from-[#b8904d] to-[#5c1a2e] sm:left-[40%]"
            style={{ scaleY: progress }}
            aria-hidden
          />
          {/* Traveling burgundy rose-dot marker */}
          <motion.span
            className="pointer-events-none absolute left-[38%] z-20 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#faf3eb] bg-[#5c1a2e] shadow-[0_0_0_3px_rgba(184,144,77,0.35)] sm:left-[40%]"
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
                  {/* Timestamp (left) */}
                  <RevealOnScroll direction="left" delay={Math.min(i * 0.05, 0.25)} className="pr-5 text-right sm:pr-8">
                    <span className="font-serif text-base font-semibold tracking-[0.06em] text-[#4a1723] tabular-nums sm:text-xl">
                      {item.time}
                    </span>
                  </RevealOnScroll>

                  {/* Tiny static hairline tick */}
                  <span
                    className="absolute left-[38%] h-2 w-2 -translate-x-1/2 rounded-full border border-[#b8904d]/75 bg-[#f1dfd6] sm:left-[40%]"
                    aria-hidden
                  />

                  {/* Icon + Title (right) */}
                  <RevealOnScroll direction="right" delay={Math.min(i * 0.05 + 0.04, 0.3)} className="flex items-center gap-3 pl-5 sm:gap-3.5 sm:pl-8">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#b8904d]/40 bg-[#fffcf7]/90 text-[#5c1a2e] shadow-sm sm:h-10 sm:w-10">
                      <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden />
                    </span>
                    <span className="font-serif text-[16px] font-medium leading-snug text-[#4a1723] sm:text-lg">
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
