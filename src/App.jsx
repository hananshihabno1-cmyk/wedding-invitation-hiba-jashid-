import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Opening from './sections/Opening';
import Hero from './sections/Hero';
import CountdownSection from './sections/CountdownSection';
import Timeline from './sections/Timeline';
import Trailer from './sections/Trailer';
import Venue from './sections/Venue';
import RSVP from './sections/RSVP';
import WishesWall from './sections/WishesWall';
import Ending from './sections/Ending';
import ScrollIndicator from './components/ScrollIndicator';
import SubtleParticles from './components/SubtleParticles';
import AudioControl from './components/AudioControl';
import { useOpeningFlow } from './hooks/useOpeningFlow';
import { useAmbientAudio } from './hooks/useAmbientAudio';

export default function App() {
  const {
    phase,
    begin,
    advanceToMonogram,
    advanceToBreaking,
    complete,
    isComplete,
  } = useOpeningFlow();

  const { startFromGesture, markOpeningComplete, isMuted, toggleMute } =
    useAmbientAudio();
  const [showScrollHint, setShowScrollHint] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('opening-locked', !isComplete);
    return () => document.body.classList.remove('opening-locked');
  }, [isComplete]);

  useEffect(() => {
    if (!isComplete) return;
    setShowScrollHint(true);
    markOpeningComplete();
  }, [isComplete, markOpeningComplete]);

  useEffect(() => {
    if (!showScrollHint || hasScrolled) return;

    const onScroll = () => {
      if (window.scrollY > 24) {
        setHasScrolled(true);
        setShowScrollHint(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [showScrollHint, hasScrolled]);

  const handleSealTap = useCallback(() => {
    begin();
    startFromGesture();
  }, [begin, startFromGesture]);

  const handlePhaseComplete = useCallback(
    (next) => {
      if (next === 'monogram') advanceToMonogram();
      else if (next === 'breaking') advanceToBreaking();
      else if (next === 'complete') complete();
    },
    [advanceToMonogram, advanceToBreaking, complete],
  );

  return (
    <div className="relative min-h-[100dvh] luxury-gradient">
      {isComplete && <SubtleParticles />}

      <Opening
        phase={phase}
        onSealTap={handleSealTap}
        onPhaseComplete={handlePhaseComplete}
      />

      <AnimatePresence>
        {isComplete && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <Hero visible={isComplete} />

            <div>
              <CountdownSection />
              <Timeline />
              <Trailer />
              <Venue />
              <RSVP />
              <WishesWall />
              <Ending />
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showScrollHint && !hasScrolled && <ScrollIndicator key="scroll-hint" />}
      </AnimatePresence>

      <AnimatePresence>
        {isComplete && (
          <AudioControl key="audio-control" isMuted={isMuted} onToggle={toggleMute} />
        )}
      </AnimatePresence>
    </div>
  );
}
