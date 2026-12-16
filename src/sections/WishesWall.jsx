import { motion } from 'framer-motion';
import RevealOnScroll from '../components/RevealOnScroll';

const PLACEHOLDER_WISHES = [
  { name: 'Guest One', message: 'Wishing you a lifetime of happiness.' },
  { name: 'Guest Two', message: 'So excited to celebrate with you both.' },
  { name: 'Guest Three', message: 'May your love grow stronger every day.' },
  { name: 'Guest Four', message: 'Congratulations on your beautiful journey.' },
];

export default function WishesWall() {
  return (
    <section id="wishes" className="py-24 overflow-hidden">
      <RevealOnScroll className="text-center mb-10 px-6">
        <p className="font-script text-3xl text-champagne/70 mb-2">wishes</p>
        <h2 className="font-serif text-2xl tracking-[0.4em] uppercase text-cream">
          Wall
        </h2>
      </RevealOnScroll>

      <RevealOnScroll delay={0.1}>
        <div className="flex gap-4 overflow-x-auto px-6 pb-4 snap-x snap-mandatory scrollbar-hide touch-pan-x">
          {PLACEHOLDER_WISHES.map((wish, i) => (
            <motion.article
              key={wish.name}
              className="snap-center shrink-0 w-[72vw] max-w-[280px] border border-champagne/15 bg-wine/25 px-5 py-6"
              whileHover={{
                boxShadow: '0 0 32px rgba(200, 160, 100, 0.15)',
                borderColor: 'rgba(232, 220, 200, 0.35)',
              }}
              transition={{ duration: 0.4 }}
            >
              <p className="font-serif text-sm text-cream/90 leading-relaxed mb-4">
                {wish.message}
              </p>
              <p className="text-[10px] tracking-[0.25em] uppercase text-luxury-muted">
                — {wish.name}
              </p>
            </motion.article>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
