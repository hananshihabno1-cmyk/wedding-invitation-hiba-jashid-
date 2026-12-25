import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { Heart } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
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
      className="relative w-full overflow-hidden bg-surface-deep px-4 py-22 sm:px-6 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-3xl">
        <RevealOnScroll className="mb-14 text-center sm:mb-20">
          <p className="font-serif text-[12px] font-medium uppercase tracking-[0.32em] text-gold-light sm:text-[13px]">
            Our Journey
          </p>
          <h2 className="mt-2 font-script text-[clamp(2.9rem,12vw,4.2rem)] leading-tight text-cream">
            Love Story
          </h2>
          <div
            className="mx-auto mt-3 h-px w-24 bg-gradient-to-r from-transparent via-gold-light/80 to-transparent"
            aria-hidden
          />
          <p className="mx-auto mt-4 max-w-md font-serif text-base italic leading-relaxed text-champagne/88 sm:text-lg">
            Every chapter brought two hearts a little closer together.
          </p>
        </RevealOnScroll>

        {/* Scroll-linked timeline rail + traveling heart */}
        <div ref={trackRef} className="relative pb-6">
          {/* Base vertical line */}
          <div
            className="absolute top-0 bottom-0 left-[22px] w-px bg-gold-light/28 sm:left-1/2 sm:-translate-x-1/2"
            aria-hidden
          />

          {/* Filled luminous gold progress line */}
          <motion.div
            className="absolute top-0 bottom-0 left-[22px] w-[1.5px] origin-top bg-gradient-to-b from-gold-light via-champagne to-gold-light sm:left-1/2 sm:-translate-x-1/2"
            style={{ scaleY: progress }}
            aria-hidden
          />

          {/* Traveling heart marker following the visitor's scroll */}
          <motion.div
            className="pointer-events-none absolute left-[22px] z-20 -translate-x-1/2 -translate-y-1/2 sm:left-1/2"
            style={{ top: heartTop }}
            aria-hidden
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-light/80 bg-burgundy shadow-[0_4px_16px_rgba(13,8,9,0.55)]">
              <Heart
                className="h-4 w-4 fill-cream text-cream"
                strokeWidth={1.6}
              />
            </span>
          </motion.div>

          <ul className="space-y-9 sm:space-y-14">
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
                  <span
                    className="absolute left-[22px] top-6 z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-gold-light bg-surface-deep sm:left-1/2 sm:top-1/2 sm:-translate-y-1/2"
                    aria-hidden
                  />

                  <RevealOnScroll
                    direction={isLeft ? 'left' : 'right'}
                    delay={Math.min(index * 0.06, 0.25)}
                    className="w-full"
                  >
                    <article
                      className={`relative rounded-xl border border-gold-light/30 bg-surface-card/75 px-5 py-6 shadow-[0_10px_30px_rgba(13,8,9,0.34)] sm:px-7 sm:py-7 ${
                        isLeft ? 'sm:text-right' : 'sm:text-left'
                      }`}
                    >
                      <span
                        className="pointer-events-none absolute inset-1.5 rounded-[9px] border border-gold-light/12"
                        aria-hidden
                      />
                      <p className="relative z-10 font-serif text-[12px] font-semibold uppercase tracking-[0.26em] text-gold-light">
                        {event.label}
                      </p>
                      <h3 className="relative z-10 mt-1.5 font-serif text-[22px] font-semibold tracking-wide text-cream sm:text-[26px]">
                        {event.title}
                      </h3>
                      <p className="relative z-10 mt-2.5 font-serif text-[16.5px] leading-[1.68] text-champagne/92 sm:text-[17.5px]">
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
