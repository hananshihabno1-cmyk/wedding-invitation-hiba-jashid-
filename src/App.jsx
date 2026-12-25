import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Opening from './sections/Opening';
import Hero from './sections/Hero';
import CountdownSection from './sections/CountdownSection';
import Timeline from './sections/Timeline';
import Trailer from './sections/Trailer';
import Venue from './sections/Venue';
import Schedule from './sections/Schedule';
import RSVP from './sections/RSVP';
import WishesWall from './sections/WishesWall';
import Ending from './sections/Ending';
import SubtleParticles from './components/SubtleParticles';
import AudioControl from './components/AudioControl';
import SectionDivider from './components/SectionDivider';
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

  const {
    startFromGesture,
    markOpeningComplete,
    pausePianoForVideo,
    resumePianoAfterVideo,
    sealTiming,
    isMuted,
    toggleMute,
  } = useAmbientAudio();

  useEffect(() => {
    document.body.classList.toggle('opening-locked', !isComplete);
    return () => document.body.classList.remove('opening-locked');
  }, [isComplete]);

  useEffect(() => {
    if (!isComplete) return;
    markOpeningComplete();
  }, [isComplete, markOpeningComplete]);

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
      {/* Preserved dark candlelit envelope opening — completely untouched */}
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
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="parchment-canvas relative z-10 w-full overflow-x-clip"
          >
            <SubtleParticles />

            <Hero visible={isComplete} sealTiming={sealTiming} />
            <SectionDivider from="#faf3eb" to="#f1dfd6" variant="soft" />

            <CountdownSection />
            <SectionDivider from="#f1dfd6" to="#faf3eb" variant="deckle" />

            <Timeline />
            <SectionDivider from="#faf3eb" to="#f1dfd6" variant="soft" flip />

            <Trailer
              onVideoPlay={pausePianoForVideo}
              onVideoStop={resumePianoAfterVideo}
            />
            <SectionDivider from="#f1dfd6" to="#faf3eb" variant="arch" />

            <Venue />
            <SectionDivider from="#faf3eb" to="#f1dfd6" variant="soft" />

            <Schedule />
            <SectionDivider from="#f1dfd6" to="#faf3eb" variant="deckle" flip />

            <RSVP />
            <SectionDivider from="#faf3eb" to="#f3e4da" variant="soft" />

            <WishesWall />
            <SectionDivider from="#f3e4da" to="#faf3eb" variant="arch" flip />

            <Ending />
          </motion.main>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isComplete && (
          <AudioControl key="audio-control" isMuted={isMuted} onToggle={toggleMute} />
        )}
      </AnimatePresence>
    </div>
  );
}
