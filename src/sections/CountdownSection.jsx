import RevealOnScroll from '../components/RevealOnScroll';
import Countdown from './Countdown';
import { WEDDING_DISPLAY } from '../utils/constants';

export default function CountdownSection() {
  return (
    <section
      id="countdown"
      className="relative w-full bg-[#f1dfd6] px-4 py-20 text-center sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-lg">
        <RevealOnScroll>
          <p className="font-serif text-[11px] font-medium uppercase tracking-[0.34em] text-[#7c5347] sm:text-xs">
            {WEDDING_DISPLAY.shortDate}
          </p>
          <h2 className="mt-2 font-script text-[clamp(2.5rem,10vw,3.4rem)] leading-tight text-[#4a1723]">
            Wedding begins in
          </h2>
          <div
            className="mx-auto mt-3 mb-9 h-px w-20 bg-gradient-to-r from-transparent via-[#b8904d]/70 to-transparent"
            aria-hidden
          />
        </RevealOnScroll>

        <RevealOnScroll delay={0.12}>
          <Countdown />
        </RevealOnScroll>

        <RevealOnScroll delay={0.22}>
          <p className="mt-6 font-serif text-sm italic text-[#6b3a3e]/85 sm:text-base">
            {WEDDING_DISPLAY.day}, {WEDDING_DISPLAY.dateFull} &middot; {WEDDING_DISPLAY.time}
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
