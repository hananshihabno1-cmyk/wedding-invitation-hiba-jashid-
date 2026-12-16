import RevealOnScroll from '../components/RevealOnScroll';
import LuxuryButton from '../components/LuxuryButton';

export default function Venue() {
  const handleDirections = () => {
    window.open('https://maps.google.com', '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="venue" className="py-24 px-6 text-center max-w-xl mx-auto">
      <RevealOnScroll>
        <p className="font-script text-3xl text-champagne/70 mb-2">the</p>
        <h2 className="font-serif text-2xl tracking-[0.4em] uppercase text-cream mb-6">
          Venue
        </h2>
        <p className="text-luxury-muted text-sm tracking-wide mb-8 max-w-sm mx-auto">
          Venue details will be shared here.
        </p>
        <LuxuryButton onClick={handleDirections}>
          Get Venue Direction
        </LuxuryButton>
      </RevealOnScroll>
    </section>
  );
}
