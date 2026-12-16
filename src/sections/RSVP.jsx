import { useState } from 'react';
import RevealOnScroll from '../components/RevealOnScroll';
import LuxuryButton from '../components/LuxuryButton';
import TicketModal from '../components/TicketModal';

export default function RSVP() {
  const [response, setResponse] = useState(null);
  const [ticketOpen, setTicketOpen] = useState(false);

  const handleYes = () => {
    setResponse('yes');
    setTicketOpen(true);
  };

  return (
    <section id="rsvp" className="py-24 px-6 text-center max-w-md mx-auto">
      <RevealOnScroll>
        <p className="font-script text-3xl text-champagne/70 mb-2">kindly</p>
        <h2 className="font-serif text-2xl tracking-[0.4em] uppercase text-cream mb-8">
          RSVP
        </h2>

        <LuxuryButton
          className="mb-10"
          onClick={() => document.getElementById('rsvp-form')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Reserve Your Presence
        </LuxuryButton>

        <div id="rsvp-form" className="flex justify-center gap-6">
          <button
            type="button"
            onClick={handleYes}
            className={`font-serif text-sm tracking-[0.3em] uppercase px-6 py-2 border transition-colors ${
              response === 'yes'
                ? 'border-champagne bg-burgundy/40 text-cream'
                : 'border-champagne/25 text-champagne/70 hover:border-champagne/50'
            }`}
          >
            Yes
          </button>
          <button
            type="button"
            onClick={() => setResponse('no')}
            className={`font-serif text-sm tracking-[0.3em] uppercase px-6 py-2 border transition-colors ${
              response === 'no'
                ? 'border-champagne/50 text-cream/80'
                : 'border-champagne/25 text-champagne/70 hover:border-champagne/50'
            }`}
          >
            No
          </button>
        </div>
      </RevealOnScroll>

      <TicketModal open={ticketOpen} onClose={() => setTicketOpen(false)} />
    </section>
  );
}
