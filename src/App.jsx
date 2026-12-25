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
import RsvpInfoButton from './components/RsvpInfoButton';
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
            className="royal-canvas relative z-10 w-full overflow-x-clip"
          >
            <SubtleParticles />

            <Hero visible={isComplete} sealTiming={sealTiming} />
            <SectionDivider from="#2b0f18" to="#3a1522" variant="soft" />

            <CountdownSection />
            <SectionDivider from="#3a1522" to="#2b0f18" variant="deckle" />

            <Timeline />
            <SectionDivider from="#2b0f18" to="#3a1522" variant="soft" flip />

            <Trailer
              onVideoPlay={pausePianoForVideo}
              onVideoStop={resumePianoAfterVideo}
            />
            <SectionDivider from="#3a1522" to="#2b0f18" variant="arch" />

            <Venue />
            <SectionDivider from="#2b0f18" to="#3a1522" variant="soft" />

            <Schedule />
            <SectionDivider from="#3a1522" to="#2b0f18" variant="deckle" flip />

            <RSVP />
            <SectionDivider from="#2b0f18" to="#3a1522" variant="soft" />

            <WishesWall />
            <SectionDivider from="#3a1522" to="#2b0f18" variant="arch" flip />

            <Ending />
          </motion.main>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isComplete && <RsvpInfoButton key="rsvp-info-btn" />}
        {isComplete && (
          <AudioControl key="audio-control" isMuted={isMuted} onToggle={toggleMute} />
        )}
      </AnimatePresence>
    </div>
  );
}
