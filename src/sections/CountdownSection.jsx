import RevealOnScroll from '../components/RevealOnScroll';
import Countdown from './Countdown';

export default function CountdownSection() {
  return (
    <section id="countdown" className="py-24 px-6 text-center">
      <RevealOnScroll>
        <p className="font-script text-4xl text-cream mb-6">May</p>
        <div className="max-w-xs mx-auto mb-10 opacity-60">
          <div className="grid grid-cols-7 gap-2 text-[10px] tracking-wider text-luxury-muted mb-3">
            {['S', 'S', 'M', 'T', 'W', 'T', 'F'].map((d, i) => (
              <span key={`${d}-${i}`} className="font-serif">
                {d}
              </span>
            ))}
          </div>
          <p className="font-serif text-xs text-luxury-muted tracking-widest">
            Calendar placeholder — 21 highlighted
          </p>
        </div>
        <Countdown />
      </RevealOnScroll>
    </section>
  );
}
