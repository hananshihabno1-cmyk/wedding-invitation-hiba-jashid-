import { motion } from 'framer-motion';

export default function LuxuryButton({
  children,
  onClick,
  className = '',
  type = 'button',
  variant = 'burgundy',
  disabled = false,
}) {
  const styles =
    variant === 'outline'
      ? 'border border-gold-light/45 bg-surface-deep/60 text-cream hover:border-gold-light hover:bg-burgundy/60'
      : 'border border-gold-light/70 bg-burgundy text-cream shadow-[0_8px_22px_rgba(13,8,9,0.45)] hover:bg-[#6f2239] hover:border-champagne';

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-full px-7 py-3.5
        font-serif text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.22em]
        transition-colors duration-300 cursor-pointer touch-manipulation
        disabled:opacity-55 disabled:cursor-not-allowed
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light/70
        ${styles}
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
