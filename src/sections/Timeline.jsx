import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { Heart } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import FloralDecor from '../components/FloralDecor';
import { LOVE_STORY } from '../utils/constants';

export default function Timeline() {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 72%', 'end 68%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  });

  const progress = prefersReducedMotion ? scrollYProgress : smoothProgress;
  const heartTop = useTransform(progress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="love-story"
      className="relative w-full overflow-hidden bg-[#faf3eb] px-4 py-20 sm:px-6 sm:py-28"
    >
      <FloralDecor position="top-right" className="w-24 opacity-45 sm:w-36 sm:opacity-60" />
      <FloralDecor position="bottom-left" className="w-24 opacity-45 sm:w-36 sm:opacity-60" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <RevealOnScroll className="mb-14 text-center sm:mb-20">
          <p className="font-serif text-[11px] font-medium uppercase tracking-[0.34em] text-[#7c5347] sm:text-xs">
            Our Journey
          </p>
          <h2 className="mt-2 font-script text-[clamp(2.7rem,11vw,3.8rem)] leading-tight text-[#4a1723]">
            Love Story
          </h2>
          <div
            className="mx-auto mt-3 h-px w-20 bg-gradient-to-r from-transparent via-[#b8904d]/75 to-transparent"
            aria-hidden
          />
          <p className="mx-auto mt-4 max-w-sm font-serif text-sm italic text-[#6b3a3e]/80 sm:text-base">
            Every chapter brought two hearts a little closer together.
          </p>
        </RevealOnScroll>

        {/* Scroll-linked timeline rail + traveling heart */}
        <div ref={trackRef} className="relative pb-6">
          {/* Base vertical line: left rail on mobile, centered on sm+ */}
          <div
            className="absolute top-0 bottom-0 left-[22px] w-px bg-[#b8904d]/30 sm:left-1/2 sm:-translate-x-1/2"
            aria-hidden
          />

          {/* Filled burgundy progress line */}
          <motion.div
            className="absolute top-0 bottom-0 left-[22px] w-[1.5px] origin-top bg-gradient-to-b from-[#b8904d] via-[#7a2438] to-[#5c1a2e] sm:left-1/2 sm:-translate-x-1/2"
            style={{ scaleY: progress }}
            aria-hidden
          />

          {/* Traveling heart marker following the visitor's scroll */}
          <motion.div
            className="pointer-events-none absolute left-[22px] z-20 -translate-x-1/2 -translate-y-1/2 sm:left-1/2"
            style={{ top: heartTop }}
            aria-hidden
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#b8904d]/65 bg-[#faf3eb] shadow-[0_3px_14px_rgba(92,26,46,0.22)] sm:h-9 sm:w-9">
              <Heart
                className="h-4 w-4 fill-[#7a2438] text-[#5c1a2e]"
                strokeWidth={1.6}
              />
            </span>
          </motion.div>

          <ul className="space-y-10 sm:space-y-14">
            {LOVE_STORY.map((event, index) => {
              const isLeft = event.side === 'left';
              return (
                <li
                  key={event.id}
                  className={`relative flex items-start pl-14 sm:pl-0 ${
                    isLeft
                      ? 'sm:justify-start sm:pr-[54%]'
                      : 'sm:justify-end sm:pl-[54%]'
                  }`}
                >
                  {/* Delicate static anchor dot on the rail */}
                  <span
                    className="absolute left-[22px] top-6 z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-[#b8904d]/75 bg-[#faf3eb] sm:left-1/2 sm:top-1/2 sm:-translate-y-1/2"
                    aria-hidden
                  />

                  <RevealOnScroll
                    direction={isLeft ? 'left' : 'right'}
                    delay={Math.min(index * 0.06, 0.25)}
                    className="w-full"
                  >
                    <article
                      className={`relative rounded-xl border border-[#b8904d]/28 bg-[#fffcf7]/85 px-5 py-5 shadow-[0_8px_26px_rgba(74,23,35,0.055)] sm:px-6 sm:py-6 ${
                        isLeft ? 'sm:text-right' : 'sm:text-left'
                      }`}
                    >
                      <span
                        className="pointer-events-none absolute inset-1 rounded-[9px] border border-[#5c1a2e]/8"
                        aria-hidden
                      />
                      <p className="relative z-10 font-serif text-[11px] font-medium uppercase tracking-[0.28em] text-[#b8904d]">
                        {event.label}
                      </p>
                      <h3 className="relative z-10 mt-1 font-serif text-xl font-semibold tracking-wide text-[#4a1723] sm:text-2xl">
                        {event.title}
                      </h3>
                      <p className="relative z-10 mt-2 font-serif text-[15px] leading-relaxed text-[#6b3a3e]/90 sm:text-base">
                        {event.description}
                      </p>
                    </article>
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
