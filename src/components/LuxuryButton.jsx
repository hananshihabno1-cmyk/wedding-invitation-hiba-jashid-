import { motion } from 'framer-motion';

export default function LuxuryButton({
  children,
  onClick,
  className = '',
  type = 'button',
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className={`
        font-serif text-sm tracking-[0.25em] uppercase
        px-8 py-3.5
        border border-champagne/30
        text-champagne
        bg-wine/40 backdrop-blur-sm
        transition-colors duration-500
        hover:border-champagne/60 hover:bg-burgundy/30
        focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne/50
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
