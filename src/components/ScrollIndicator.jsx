import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function ScrollIndicator({ className = '' }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={`pointer-events-none flex flex-col items-center gap-1 select-none ${className}`}
    >
      <span className="font-script text-xl sm:text-2xl text-[#6b3a3e]/85 leading-none">
        Scroll down
      </span>
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown
          className="h-4 w-4 text-[#8c5a4f]/75"
          strokeWidth={1.5}
          aria-hidden
        />
      </motion.div>
    </div>
  );
}
