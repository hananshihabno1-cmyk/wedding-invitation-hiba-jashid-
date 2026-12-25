import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { EASE_LUXURY } from '../utils/constants';

export default function AudioControl({ isMuted, onToggle }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
      aria-pressed={isMuted}
      title={isMuted ? 'Unmute music' : 'Mute music'}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: EASE_LUXURY }}
      className="fixed z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#e6cda0]/45 bg-[#4a1723]/92 text-[#faf3eb] shadow-[0_6px_22px_rgba(48,14,22,0.35)] transition-colors duration-200 touch-manipulation hover:bg-[#5c1a2e] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8904d]/70"
      style={{
        bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))',
        right: 'calc(1.25rem + env(safe-area-inset-right, 0px))',
      }}
    >
      {isMuted ? (
        <VolumeX className="h-[18px] w-[18px]" strokeWidth={1.65} aria-hidden />
      ) : (
        <Volume2 className="h-[18px] w-[18px]" strokeWidth={1.65} aria-hidden />
      )}
    </motion.button>
  );
}
