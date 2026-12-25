import RevealOnScroll from '../components/RevealOnScroll';
import FloralDecor from '../components/FloralDecor';
import { COUPLE, WEDDING_DISPLAY } from '../utils/constants';

export default function Ending() {
  return (
    <footer
      id="ending"
      className="relative w-full overflow-hidden bg-surface-deep px-6 pt-22 pb-32 text-center sm:pt-26 sm:pb-36"
    >
      {/* Subtle balanced closing floral framing */}
      <FloralDecor position="bottom-left" className="w-24 opacity-50 sm:w-32 sm:opacity-60" />
      <FloralDecor position="bottom-right" className="w-24 opacity-50 sm:w-32 sm:opacity-60" />

      <RevealOnScroll className="relative z-10 mx-auto max-w-md pb-4">
        <p className="font-serif text-xl italic leading-relaxed text-champagne sm:text-2xl">
          Awaiting your graceful presence.
        </p>
        <p className="mt-4 font-script text-5xl text-cream sm:text-6xl">
          {COUPLE.bride.first} &amp; {COUPLE.groom.first}
        </p>
        <div
          className="mx-auto my-5 h-px w-20 bg-gradient-to-r from-transparent via-gold-light/85 to-transparent"
          aria-hidden
        />
        <p className="font-serif text-sm uppercase tracking-[0.3em] text-gold-light">
          {WEDDING_DISPLAY.dateFull}
        </p>
      </RevealOnScroll>
    </footer>
  );
}
