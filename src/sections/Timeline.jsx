import RevealOnScroll, { RevealLine } from '../components/RevealOnScroll';

const PLACEHOLDER_EVENTS = [
  { side: 'left', title: 'First Meeting', year: '—' },
  { side: 'right', title: 'The Proposal', year: '—' },
  { side: 'left', title: 'Engagement', year: '—' },
  { side: 'right', title: 'The Wedding', year: '2026' },
];

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-24 px-6 max-w-2xl mx-auto">
      <RevealOnScroll className="text-center mb-16">
        <p className="font-script text-3xl text-champagne/70 mb-2">our</p>
        <h2 className="font-serif text-2xl tracking-[0.4em] uppercase text-cream">
          Story
        </h2>
      </RevealOnScroll>

      <div className="relative">
        <div
          className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-champagne/20"
          aria-hidden
        />

        <ul className="space-y-16">
          {PLACEHOLDER_EVENTS.map((event, i) => (
            <li
              key={event.title}
              className={`relative flex ${
                event.side === 'left' ? 'justify-start pr-[52%]' : 'justify-end pl-[52%]'
              }`}
            >
              <RevealOnScroll delay={i * 0.1} className="w-full">
                <div className="border border-champagne/15 bg-wine/20 px-5 py-4 backdrop-blur-sm">
                  <RevealLine className="font-serif text-lg tracking-wide text-cream">
                    {event.title}
                  </RevealLine>
                  <RevealLine
                    delay={0.08}
                    className="text-xs tracking-[0.3em] uppercase text-luxury-muted mt-1"
                  >
                    {event.year}
                  </RevealLine>
                </div>
              </RevealOnScroll>
              <span
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-burgundy border border-champagne/40"
                aria-hidden
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
