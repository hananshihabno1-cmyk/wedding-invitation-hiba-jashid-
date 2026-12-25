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
      ? 'border border-[#5c1a2e]/35 bg-[#fffcf7]/75 text-[#4a1723] hover:border-[#5c1a2e]/70 hover:bg-[#5c1a2e]/6'
      : variant === 'dark'
        ? 'border border-champagne/30 bg-wine/40 text-champagne hover:border-champagne/60 hover:bg-burgundy/30'
        : 'border border-[#b8904d]/45 bg-[#5c1a2e] text-[#faf3eb] shadow-[0_6px_18px_rgba(74,23,35,0.24)] hover:bg-[#4a1723] hover:border-[#d4b06a]/70';

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-full px-7 py-3
        font-serif text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.24em]
        transition-colors duration-300 cursor-pointer touch-manipulation
        disabled:opacity-55 disabled:cursor-not-allowed
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8904d]/60
        ${styles}
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
