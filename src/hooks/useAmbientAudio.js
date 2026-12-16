import { useCallback, useRef } from 'react';
import { ASSETS } from '../utils/constants';

export function useAmbientAudio() {
  const audioRef = useRef(null);
  const startedRef = useRef(false);

  const startPiano = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    const audio = new Audio(ASSETS.piano);
    audio.volume = 0;
    audio.loop = false;
    audioRef.current = audio;

    audio.play().catch(() => {});

    const fadeIn = setInterval(() => {
      if (!audioRef.current) return;
      if (audioRef.current.volume < 0.35) {
        audioRef.current.volume = Math.min(0.35, audioRef.current.volume + 0.02);
      } else {
        clearInterval(fadeIn);
      }
    }, 120);

    const onTimeUpdate = () => {
      const { currentTime, duration } = audio;
      if (!duration || duration - currentTime > 8) return;
      const remaining = duration - currentTime;
      audio.volume = Math.max(0, (remaining / 8) * 0.35);
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
    });
  }, []);

  const playSealSound = useCallback(() => {
    const sealAudio = new Audio(ASSETS.sealOpenSound);
    sealAudio.volume = 0.7;
    sealAudio.play().catch(() => {});
  }, []);

  return { startPiano, playSealSound };
}
