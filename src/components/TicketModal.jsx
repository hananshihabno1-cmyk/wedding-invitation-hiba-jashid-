import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Ticket } from 'lucide-react';
import { COUPLE, EASE_LUXURY, VENUE, WEDDING_DISPLAY } from '../utils/constants';

export default function TicketModal({
  open,
  onClose,
  guestName = 'Honoured Guest',
  memberCount = 1,
  isPreview = false,
}) {
  const safeCount = Math.max(1, Math.min(20, Number(memberCount) || 1));
  const tickets = Array.from({ length: safeCount }, (_, i) => i + 1);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[100] bg-[#1a070c]/80 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-0 z-[101] flex items-center justify-center p-3 sm:p-5 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Wedding admission tickets"
              className="pointer-events-auto relative flex max-h-[90svh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#d6b26f]/55 bg-[#faf3eb] shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
              initial={{ scale: 0.92, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 12, opacity: 0 }}
              transition={{ duration: 0.42, ease: EASE_LUXURY }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="relative border-b border-[#b8904d]/30 bg-[#f1dfd6] px-5 py-4 text-center sm:px-7">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close tickets"
                  className="absolute top-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#5c1a2e]/20 bg-[#fffcf7]/80 text-[#4a1723] transition hover:bg-white"
                >
                  <X size={18} strokeWidth={1.7} />
                </button>
                <div className="inline-flex items-center gap-1.5 text-[#7c5347]">
                  <Ticket className="h-4 w-4 text-[#b8904d]" strokeWidth={1.6} aria-hidden />
                  <span className="font-serif text-[11px] font-semibold uppercase tracking-[0.26em]">
                    {safeCount} Admission {safeCount === 1 ? 'Ticket' : 'Tickets'}
                  </span>
                </div>
                <h3 className="mt-1 font-script text-3xl leading-tight text-[#4a1723]">
                  We can&apos;t wait to celebrate
                </h3>
                {isPreview && (
                  <p className="mt-1.5 inline-block rounded-full border border-[#b8904d]/45 bg-[#fffcf7]/85 px-3 py-0.5 font-serif text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7c5347]">
                    Preview Only — Connect Supabase to Save
                  </p>
                )}
              </div>

              {/* Scrollable Ticket Stack */}
              <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6">
                {tickets.map((num, idx) => (
                  <motion.div
                    key={num}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(idx * 0.07, 0.35),
                      ease: EASE_LUXURY,
                    }}
                    className="relative overflow-hidden rounded-xl p-[2px] shadow-[0_8px_24px_rgba(74,23,35,0.14)]"
                    style={{
                      background:
                        'linear-gradient(135deg, #8b6914 0%, #c9a24c 28%, #eed99c 52%, #a67c22 76%, #6b4f0a 100%)',
                    }}
                  >
                    <div className="flex flex-col sm:flex-row">
                      {/* Stub */}
                      <div className="flex items-center justify-between border-b border-dashed border-[#5c1a2e]/25 bg-[#f1dfd6] px-4 py-2 sm:w-14 sm:shrink-0 sm:flex-col sm:justify-center sm:border-r sm:border-b-0 sm:px-2 sm:py-4">
                        <span className="font-serif text-[11px] font-semibold tracking-[0.22em] text-[#4a1723] sm:[writing-mode:vertical-rl] sm:rotate-180">
                          HJ &bull; {WEDDING_DISPLAY.year}
                        </span>
                        <span className="font-serif text-[10px] uppercase tracking-[0.2em] text-[#7c5347] sm:hidden">
                          {num} / {safeCount}
                        </span>
                      </div>

                      {/* Main Ticket Body */}
                      <div className="relative flex-1 bg-[#fffcf7] px-5 py-5 text-center text-[#3d0f1c] sm:px-6 sm:py-6">
                        <p className="font-serif text-[10px] font-medium uppercase tracking-[0.28em] text-[#7c5347]">
                          We invite you to be part of our forever
                        </p>
                        <p className="mt-1 font-script text-2xl text-[#5c1a2e]">
                          the wedding celebration
                        </p>
                        <p className="mt-1 font-serif text-2xl font-semibold tracking-[0.06em] text-[#3d0f1c] sm:text-3xl">
                          {COUPLE.bride.first} &amp; {COUPLE.groom.first}
                        </p>

                        <div className="mt-3 border-y border-dashed border-[#b8904d]/40 py-2.5">
                          <p className="font-serif text-[10px] uppercase tracking-[0.25em] text-[#7c5347]">
                            Admit
                          </p>
                          <p className="font-serif text-lg font-semibold text-[#4a1723]">
                            {guestName.trim() || 'Honoured Guest'}
                          </p>
                        </div>

                        <div className="mt-3 grid grid-cols-3 items-center gap-2 text-center">
                          <div>
                            <span className="block font-serif text-[10px] uppercase tracking-[0.2em] text-[#7c5347]">
                              Day
                            </span>
                            <span className="font-serif text-xs font-semibold text-[#3d0f1c] sm:text-sm">
                              {WEDDING_DISPLAY.day}
                            </span>
                          </div>
                          <div className="border-x border-[#b8904d]/30 px-1">
                            <span className="block font-serif text-2xl font-semibold leading-none text-[#5c1a2e]">
                              {WEDDING_DISPLAY.dayNumber}
                            </span>
                            <span className="font-serif text-[10px] uppercase tracking-[0.14em] text-[#7c5347]">
                              Dec {WEDDING_DISPLAY.year}
                            </span>
                          </div>
                          <div>
                            <span className="block font-serif text-[10px] uppercase tracking-[0.2em] text-[#7c5347]">
                              Time
                            </span>
                            <span className="font-serif text-xs font-semibold text-[#3d0f1c] sm:text-sm">
                              {WEDDING_DISPLAY.time}
                            </span>
                          </div>
                        </div>

                        <p className="mt-3 font-serif text-[11px] italic text-[#7c5347]">
                          {VENUE.name}
                        </p>
                        <p className="mt-1 font-serif text-[10px] font-semibold uppercase tracking-[0.24em] text-[#b8904d]">
                          Ticket {num} of {safeCount}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
