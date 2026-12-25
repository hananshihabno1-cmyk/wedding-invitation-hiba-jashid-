import { motion, useReducedMotion } from 'framer-motion';

export default function ScrollIndicator({ className = '', onClick }) {
  const prefersReducedMotion = useReducedMotion();

  const handleClick = () => {
    if (onClick) {
      onClick();
      return;
    }
    const target = document.getElementById('countdown');
    target?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Scroll down to wedding countdown"
      className={`group mx-auto flex cursor-pointer flex-col items-center gap-1.5 rounded-full px-5 py-2 select-none touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light/70 ${className}`}
    >
      <span className="font-serif text-[11px] font-semibold uppercase tracking-[0.32em] text-champagne/90 transition-colors duration-300 group-hover:text-cream sm:text-[12px]">
        Scroll
      </span>

      <motion.span
        animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
        transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
        className="flex flex-col items-center"
        aria-hidden
      >
        <svg
          width="18"
          height="24"
          viewBox="0 0 18 24"
          fill="none"
          className="text-gold-light transition-colors duration-300 group-hover:text-cream"
        >
          <line
            x1="9"
            y1="1"
            x2="9"
            y2="20"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M3.5 15.5L9 21L14.5 15.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.span>
    </button>
  );
}
