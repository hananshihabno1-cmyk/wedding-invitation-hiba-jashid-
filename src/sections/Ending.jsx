import RevealOnScroll from '../components/RevealOnScroll';

export default function Ending() {
  return (
    <section id="ending" className="py-32 px-6 text-center">
      <RevealOnScroll>
        <p className="font-serif text-xl sm:text-2xl italic tracking-wide text-champagne/80 max-w-md mx-auto leading-relaxed">
          Awaiting your graceful presence.
        </p>
      </RevealOnScroll>
    </section>
  );
}
