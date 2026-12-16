import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { COUPLE, WEDDING_DATE } from '../utils/constants';

export default function TicketModal({ open, onClose }) {
  const dateStr = WEDDING_DATE.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[100] bg-off-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Wedding admission ticket"
              className="pointer-events-auto relative w-full max-w-lg overflow-hidden rounded-sm shadow-2xl"
              initial={{ scale: 0.92, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background:
                  'linear-gradient(135deg, #8b6914 0%, #c9a227 25%, #e8d48a 50%, #a67c00 75%, #6b4f0a 100%)',
              }}
            >
              <button
                type="button"
                onClick={onClose}
                className="absolute top-3 right-3 z-10 p-1 text-off-black/60 hover:text-off-black"
                aria-label="Close ticket"
              >
                <X size={20} strokeWidth={1.5} />
              </button>

              <div className="flex min-h-[200px]">
                <div className="hidden sm:flex w-12 shrink-0 items-center justify-center border-r border-dashed border-off-black/25 bg-cream/90">
                  <span
                    className="font-serif text-xs tracking-widest text-off-black/80"
                    style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                  >
                    HJ · 2026
                  </span>
                </div>

                <div className="flex-1 bg-cream/95 px-6 py-8 sm:px-8 text-off-black">
                  <p className="text-[9px] tracking-[0.35em] uppercase text-off-black/60 text-center mb-3">
                    We invite you to be part of our forever
                  </p>
                  <p className="font-script text-2xl text-center text-off-black mb-2">
                    the wedding celebration
                  </p>
                  <p className="font-serif text-3xl sm:text-4xl text-center tracking-wide mb-4">
                    {COUPLE.bride.first} & {COUPLE.groom.first}
                  </p>
                  <div className="border-t border-dashed border-off-black/20 pt-4 flex flex-col sm:flex-row justify-between gap-4 text-center sm:text-left text-xs tracking-wider">
                    <div>
                      <span className="font-script text-base block">ceremony</span>
                      <span className="font-serif uppercase">5 O&apos;Clock</span>
                    </div>
                    <div className="font-serif uppercase border-x border-off-black/15 px-4 py-1">
                      <span className="text-2xl block">{WEDDING_DATE.getDate()}</span>
                      <span className="text-[10px]">{dateStr.split(' ').slice(1).join(' ')}</span>
                    </div>
                    <div>
                      <span className="font-script text-base block">reception</span>
                      <span className="font-serif uppercase">7 O&apos;Clock</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-center mt-4 tracking-[0.2em] text-off-black/50 uppercase">
                    Admit one · Reserved
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
