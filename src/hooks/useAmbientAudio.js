import { useCallback, useEffect, useRef, useState } from 'react';
import { ASSETS } from '../utils/constants';

const PIANO_VOLUME = 0.35;
const PIANO_FADE_IN_SEC = 2.4;
const SEAL_VOLUME = 0.75;
const MUTE_RAMP_SEC = 0.08;

function getAudioContextClass() {
  if (typeof window === 'undefined') return null;
  return window.AudioContext || window.webkitAudioContext || null;
}

/**
 * Unlocks an AudioContext synchronously inside a user gesture handler (iOS Safari).
 * Plays a 1-sample silent buffer to satisfy older WebKit autoplay gates.
 */
function unlockAudioContext(ctx) {
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    const resumed = ctx.resume();
    if (resumed && typeof resumed.catch === 'function') {
      resumed.catch(() => {});
    }
  }
  try {
    const silent = ctx.createBuffer(1, 1, ctx.sampleRate || 22050);
    const src = ctx.createBufferSource();
    src.buffer = silent;
    src.connect(ctx.destination);
    src.start(0);
  } catch {
    // Ignore if silent buffer source creation is unavailable
  }
}

/**
 * Strict 3-stage audio architecture:
 * - Stage A (initial screen): no audio plays, no autoplay.
 * - Stage B (seal tap): unlock AudioContext synchronously & play seal-open.mp3 immediately.
 * - Stage C (after opening completes AND seal-open.mp3 ends/fails): start piano.mp3 once, looped continuously.
 */
export function useAmbientAudio() {
  const [isMuted, setIsMuted] = useState(false);

  const mountedRef = useRef(true);
  const mutedRef = useRef(false);
  const startedGestureRef = useRef(false);
  const sealDoneRef = useRef(false);
  const openingCompleteRef = useRef(false);
  const pianoStartedRef = useRef(false);

  // Web Audio refs (preferred for iOS unlock + real GainNode volume fades & mute)
  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const pianoRawRef = useRef(null);
  const sealRawRef = useRef(null);
  const pianoBufferRef = useRef(null);
  const sealBufferRef = useRef(null);
  const pianoSourceRef = useRef(null);
  const sealSourceRef = useRef(null);
  const abortRef = useRef(null);

  // HTMLAudio fallback refs (only used if Web Audio is unavailable or decoding fails)
  const pianoElRef = useRef(null);
  const sealElRef = useRef(null);
  const fadeIntervalRef = useRef(null);
  const onSealEndedRef = useRef(null);
  const onSealErrorRef = useRef(null);

  const clearHtmlTimersAndListeners = useCallback(() => {
    if (fadeIntervalRef.current !== null) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
    const sealEl = sealElRef.current;
    if (sealEl) {
      if (onSealEndedRef.current) {
        sealEl.removeEventListener('ended', onSealEndedRef.current);
        onSealEndedRef.current = null;
      }
      if (onSealErrorRef.current) {
        sealEl.removeEventListener('error', onSealErrorRef.current);
        onSealErrorRef.current = null;
      }
    }
  }, []);

  // Passively prefetch raw MP3 bytes (no audio hardware touched before user tap)
  useEffect(() => {
    mountedRef.current = true;
    const controller = new AbortController();
    abortRef.current = controller;

    const prefetch = async (url, targetRef) => {
      try {
        const res = await fetch(url, {
          cache: 'no-cache',
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = await res.arrayBuffer();
        if (mountedRef.current) targetRef.current = data;
      } catch {
        // Ignore aborts or network errors; handled gracefully on playback
      }
    };

    prefetch(ASSETS.sealOpenSound, sealRawRef);
    prefetch(ASSETS.piano, pianoRawRef);

    return () => {
      mountedRef.current = false;
      controller.abort();
      abortRef.current = null;
      clearHtmlTimersAndListeners();

      if (pianoSourceRef.current) {
        pianoSourceRef.current.onended = null;
        try {
          pianoSourceRef.current.stop();
        } catch {
          // Already stopped
        }
        pianoSourceRef.current = null;
      }
      if (sealSourceRef.current) {
        sealSourceRef.current.onended = null;
        try {
          sealSourceRef.current.stop();
        } catch {
          // Already stopped
        }
        sealSourceRef.current = null;
      }
      if (ctxRef.current) {
        const ctx = ctxRef.current;
        ctxRef.current = null;
        masterGainRef.current = null;
        ctx.close?.().catch(() => {});
      }
      if (pianoElRef.current) {
        pianoElRef.current.pause();
        pianoElRef.current = null;
      }
      if (sealElRef.current) {
        sealElRef.current.pause();
        sealElRef.current = null;
      }
    };
  }, [clearHtmlTimersAndListeners]);

  const decodeTrack = useCallback(async (ctx, url, rawRef, bufferRef) => {
    if (bufferRef.current) return bufferRef.current;
    let bytes = rawRef.current;
    if (!bytes) {
      const res = await fetch(url, {
        cache: 'no-cache',
        signal: abortRef.current?.signal,
      });
      if (!res.ok) throw new Error(`Failed to fetch ${url}`);
      bytes = await res.arrayBuffer();
      if (mountedRef.current) rawRef.current = bytes;
    }
    // decodeAudioData detaches its input ArrayBuffer, so decode a copy
    const decoded = await ctx.decodeAudioData(bytes.slice(0));
    if (mountedRef.current) bufferRef.current = decoded;
    return decoded;
  }, []);

  const startHtmlPianoFallback = useCallback(() => {
    if (!mountedRef.current || pianoElRef.current) return;
    const audio = new Audio(ASSETS.piano);
    audio.setAttribute('playsinline', '');
    audio.preload = 'auto';
    audio.loop = true;
    audio.muted = mutedRef.current;
    audio.volume = 0;
    pianoElRef.current = audio;

    audio.play().catch(() => {});

    if (fadeIntervalRef.current !== null) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }

    fadeIntervalRef.current = setInterval(() => {
      const current = pianoElRef.current;
      if (!current || !mountedRef.current) {
        if (fadeIntervalRef.current !== null) {
          clearInterval(fadeIntervalRef.current);
          fadeIntervalRef.current = null;
        }
        return;
      }
      if (current.volume < PIANO_VOLUME) {
        current.volume = Math.min(PIANO_VOLUME, current.volume + 0.02);
      } else if (fadeIntervalRef.current !== null) {
        clearInterval(fadeIntervalRef.current);
        fadeIntervalRef.current = null;
      }
    }, 120);
  }, []);

  const playPianoWithWebAudio = useCallback((ctx, buffer) => {
    if (!mountedRef.current || !ctx || !buffer || pianoSourceRef.current) return;
    const master = masterGainRef.current || ctx.destination;
    const gain = ctx.createGain();
    const now = ctx.currentTime;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(PIANO_VOLUME, now + PIANO_FADE_IN_SEC);
    gain.connect(master);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.connect(gain);
    source.onended = () => {
      if (pianoSourceRef.current === source) pianoSourceRef.current = null;
    };
    pianoSourceRef.current = source;
    source.start(0);
  }, []);

  const maybeStartPiano = useCallback(() => {
    if (
      !mountedRef.current ||
      pianoStartedRef.current ||
      !openingCompleteRef.current ||
      !sealDoneRef.current
    ) {
      return;
    }

    pianoStartedRef.current = true;
    const ctx = ctxRef.current;

    if (!ctx) {
      startHtmlPianoFallback();
      return;
    }

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    if (pianoBufferRef.current) {
      playPianoWithWebAudio(ctx, pianoBufferRef.current);
      return;
    }

    decodeTrack(ctx, ASSETS.piano, pianoRawRef, pianoBufferRef)
      .then((buffer) => {
        if (!mountedRef.current || !ctxRef.current) return;
        playPianoWithWebAudio(ctxRef.current, buffer);
      })
      .catch(() => {
        if (mountedRef.current && !pianoSourceRef.current) {
          startHtmlPianoFallback();
        }
      });
  }, [decodeTrack, playPianoWithWebAudio, startHtmlPianoFallback]);

  const markSealFinished = useCallback(() => {
    if (sealDoneRef.current) return;
    sealDoneRef.current = true;
    maybeStartPiano();
  }, [maybeStartPiano]);

  const playHtmlSealFallback = useCallback(() => {
    if (!mountedRef.current || sealElRef.current) return;
    const seal = new Audio(ASSETS.sealOpenSound);
    seal.setAttribute('playsinline', '');
    seal.preload = 'auto';
    seal.volume = SEAL_VOLUME;
    seal.muted = mutedRef.current;
    sealElRef.current = seal;

    const cleanupSeal = () => {
      if (onSealEndedRef.current) {
        seal.removeEventListener('ended', onSealEndedRef.current);
        onSealEndedRef.current = null;
      }
      if (onSealErrorRef.current) {
        seal.removeEventListener('error', onSealErrorRef.current);
        onSealErrorRef.current = null;
      }
    };

    const handleDone = () => {
      cleanupSeal();
      markSealFinished();
    };

    onSealEndedRef.current = handleDone;
    onSealErrorRef.current = handleDone;
    seal.addEventListener('ended', handleDone);
    seal.addEventListener('error', handleDone);

    const pending = seal.play();
    if (pending && typeof pending.catch === 'function') {
      pending.catch(handleDone);
    }
  }, [markSealFinished]);

  const startFromGesture = useCallback(() => {
    if (startedGestureRef.current) return;
    startedGestureRef.current = true;

    // 1. Unlock Web Audio synchronously within the original tap gesture (iOS Safari)
    const AudioCtx = getAudioContextClass();
    if (AudioCtx && !ctxRef.current) {
      try {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.setValueAtTime(mutedRef.current ? 0 : 1, ctx.currentTime);
        master.connect(ctx.destination);
        ctxRef.current = ctx;
        masterGainRef.current = master;
      } catch {
        ctxRef.current = null;
        masterGainRef.current = null;
      }
    }

    const ctx = ctxRef.current;
    if (!ctx) {
      playHtmlSealFallback();
      return;
    }

    unlockAudioContext(ctx);

    // 2. Stage B: Play seal-open.mp3 immediately (do NOT start piano.mp3 here)
    decodeTrack(ctx, ASSETS.sealOpenSound, sealRawRef, sealBufferRef)
      .then((buffer) => {
        if (!mountedRef.current || !ctxRef.current) return;
        const activeCtx = ctxRef.current;
        const master = masterGainRef.current || activeCtx.destination;

        const gain = activeCtx.createGain();
        gain.gain.setValueAtTime(SEAL_VOLUME, activeCtx.currentTime);
        gain.connect(master);

        const source = activeCtx.createBufferSource();
        source.buffer = buffer;
        source.connect(gain);
        source.onended = () => {
          if (sealSourceRef.current === source) sealSourceRef.current = null;
          markSealFinished();
        };
        sealSourceRef.current = source;
        source.start(0);
      })
      .catch(() => {
        if (mountedRef.current) {
          playHtmlSealFallback();
        }
      });

    // 3. Silently pre-decode piano bytes in the background so Stage C starts cleanly
    decodeTrack(ctx, ASSETS.piano, pianoRawRef, pianoBufferRef).catch(() => {
      // Fallback runs cleanly in Stage C if needed
    });
  }, [decodeTrack, markSealFinished, playHtmlSealFallback]);

  const markOpeningComplete = useCallback(() => {
    if (openingCompleteRef.current) return;
    openingCompleteRef.current = true;
    maybeStartPiano();
  }, [maybeStartPiano]);

  const toggleMute = useCallback(() => {
    const nextMuted = !mutedRef.current;
    mutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(nextMuted ? 0 : 1, now + MUTE_RAMP_SEC);
      if (!nextMuted && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
    }

    if (pianoElRef.current) pianoElRef.current.muted = nextMuted;
    if (sealElRef.current) sealElRef.current.muted = nextMuted;
  }, []);

  return { startFromGesture, markOpeningComplete, isMuted, toggleMute };
}

