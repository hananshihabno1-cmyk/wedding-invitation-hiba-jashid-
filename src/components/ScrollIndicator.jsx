import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function ScrollIndicator() {
  return (
    <motion.div
      className="fixed bottom-8 left-1/2 z-40 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.6 }}
    >
      <span className="text-[10px] tracking-[0.35em] uppercase text-champagne/50 font-serif">
        Scroll
      </span>
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className="w-5 h-5 text-champagne/40" strokeWidth={1} />
      </motion.div>
    </motion.div>
  );
}
