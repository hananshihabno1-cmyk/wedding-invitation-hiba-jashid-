import RevealOnScroll from '../components/RevealOnScroll';
import FloralDecor from '../components/FloralDecor';
import { COUPLE, WEDDING_DISPLAY } from '../utils/constants';

export default function Ending() {
  return (
    <footer
      id="ending"
      className="relative w-full overflow-hidden bg-[#faf3eb] px-6 pt-20 pb-28 text-center sm:pt-24 sm:pb-32"
    >
      <FloralDecor position="bottom-left" className="w-32 opacity-85 sm:w-44" />
      <FloralDecor position="bottom-right" className="w-32 opacity-85 sm:w-44" />

      <RevealOnScroll className="relative z-10 mx-auto max-w-md">
        <p className="font-serif text-lg italic leading-relaxed text-[#6b3a3e] sm:text-xl">
          Awaiting your graceful presence.
        </p>
        <p className="mt-4 font-script text-4xl text-[#4a1723] sm:text-5xl">
          {COUPLE.bride.first} &amp; {COUPLE.groom.first}
        </p>
        <div
          className="mx-auto my-4 h-px w-16 bg-gradient-to-r from-transparent via-[#b8904d]/75 to-transparent"
          aria-hidden
        />
        <p className="font-serif text-xs uppercase tracking-[0.3em] text-[#7c5347]">
          {WEDDING_DISPLAY.dateFull}
        </p>
      </RevealOnScroll>
    </footer>
  );
}
