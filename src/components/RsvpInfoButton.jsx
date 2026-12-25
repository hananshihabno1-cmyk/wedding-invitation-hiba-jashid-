import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ClipboardList } from 'lucide-react';
import { EASE_LUXURY } from '../utils/constants';

export default function RsvpInfoButton() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: EASE_LUXURY }}
      className="fixed z-40"
      style={{
        bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))',
        right: 'calc(4.65rem + env(safe-area-inset-right, 0px))',
      }}
    >
      <Link
        to="/rsvp-info"
        aria-label="Open RSVP Info page"
        className="flex h-11 items-center gap-1.5 rounded-full border border-gold-light/55 bg-surface-deep/92 px-3.5 font-serif text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne shadow-[0_6px_20px_rgba(13,8,9,0.5)] transition-colors duration-200 touch-manipulation hover:border-champagne hover:bg-burgundy hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light/80 sm:text-[12px] sm:px-4"
      >
        <ClipboardList className="h-3.5 w-3.5 shrink-0 text-gold-light" strokeWidth={1.7} aria-hidden />
        <span className="whitespace-nowrap">RSVP Info</span>
      </Link>
    </motion.div>
  );
}
