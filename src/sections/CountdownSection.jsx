import RevealOnScroll from '../components/RevealOnScroll';
import Countdown from './Countdown';
import { WEDDING_DISPLAY } from '../utils/constants';

export default function CountdownSection() {
  return (
    <section
      id="countdown"
      className="relative w-full bg-surface-burgundy px-4 py-22 text-center sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-xl">
        <RevealOnScroll>
          <p className="font-serif text-[12px] font-medium uppercase tracking-[0.32em] text-gold-light sm:text-[13px]">
            {WEDDING_DISPLAY.shortDate}
          </p>
          <h2 className="mt-2 font-script text-[clamp(2.9rem,12vw,4.2rem)] leading-tight text-cream">
            Wedding begins in
          </h2>
          <div
            className="mx-auto mt-3 mb-10 h-px w-24 bg-gradient-to-r from-transparent via-gold-light/80 to-transparent"
            aria-hidden
          />
        </RevealOnScroll>

        <RevealOnScroll delay={0.12}>
          <Countdown />
        </RevealOnScroll>

        <RevealOnScroll delay={0.22}>
          <p className="mt-7 font-serif text-base italic text-champagne/90 sm:text-lg">
            {WEDDING_DISPLAY.day}, {WEDDING_DISPLAY.dateFull} &middot; {WEDDING_DISPLAY.time}
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
