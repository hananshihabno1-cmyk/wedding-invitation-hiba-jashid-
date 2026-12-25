import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import FloralDecor from '../components/FloralDecor';
import { ASSETS, WEDDING_DISPLAY } from '../utils/constants';

export default function Trailer({ onVideoPlay, onVideoStop }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const inViewRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [needsUserTap, setNeedsUserTap] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visible = entry.isIntersecting;
        inViewRef.current = visible;

        if (visible) {
          // Autoplay muted when entering viewport to honor browser autoplay rules
          const pending = video.play();
          if (pending && typeof pending.then === 'function') {
            pending
              .then(() => {
                setNeedsUserTap(false);
              })
              .catch(() => {
                setNeedsUserTap(true);
              });
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.42 },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      video.pause();
      onVideoStop?.();
    };
  }, [onVideoStop]);

  const handlePlayEvent = () => {
    setIsPlaying(true);
    setNeedsUserTap(false);
    onVideoPlay?.();
  };

  const handlePauseOrEnd = () => {
    setIsPlaying(false);
    onVideoStop?.();
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => setNeedsUserTap(true));
    } else {
      video.pause();
    }
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isVideoMuted;
    video.muted = nextMuted;
    setIsVideoMuted(nextMuted);
    if (!nextMuted && video.paused) {
      video.play().catch(() => {});
    }
  };

  return (
    <section
      id="save-the-date"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#f1dfd6] px-4 py-20 sm:px-6 sm:py-28"
    >
      <FloralDecor position="top-left" className="w-24 opacity-50 sm:w-36 sm:opacity-65" />
      <FloralDecor position="bottom-right" className="w-24 opacity-50 sm:w-36 sm:opacity-65" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <RevealOnScroll className="mb-10 text-center sm:mb-12">
          <p className="font-serif text-[11px] font-medium uppercase tracking-[0.34em] text-[#7c5347] sm:text-xs">
            {WEDDING_DISPLAY.shortDate}
          </p>
          <h2 className="mt-2 font-script text-[clamp(2.7rem,11vw,3.7rem)] leading-tight text-[#4a1723]">
            Save the Date
          </h2>
          <div
            className="mx-auto mt-3 h-px w-20 bg-gradient-to-r from-transparent via-[#b8904d]/75 to-transparent"
            aria-hidden
          />
        </RevealOnScroll>

        <RevealOnScroll delay={0.12}>
          {/* Decorative vintage double-bordered frame */}
          <div className="relative mx-auto rounded-2xl border border-[#b8904d]/50 bg-[#fffaf3]/90 p-2.5 shadow-[0_16px_42px_rgba(74,23,35,0.14)] sm:p-4">
            {/* Inner delicate wine hairline border */}
            <div className="relative rounded-xl border border-[#5c1a2e]/20 p-1.5 sm:p-2">
              {/* Antique gold corner pips */}
              <span
                className="pointer-events-none absolute -top-1 -left-1 h-2.5 w-2.5 rotate-45 border border-[#b8904d] bg-[#f1dfd6]"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute -top-1 -right-1 h-2.5 w-2.5 rotate-45 border border-[#b8904d] bg-[#f1dfd6]"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute -bottom-1 -left-1 h-2.5 w-2.5 rotate-45 border border-[#b8904d] bg-[#f1dfd6]"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute -bottom-1 -right-1 h-2.5 w-2.5 rotate-45 border border-[#b8904d] bg-[#f1dfd6]"
                aria-hidden
              />

              {/* Preserves trailer.mp4 original 1280×720 (16:9) aspect ratio */}
              <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#1c0b10]">
                <video
                  ref={videoRef}
                  src={ASSETS.trailer}
                  className="h-full w-full object-contain"
                  muted={isVideoMuted}
                  playsInline
                  preload="metadata"
                  onPlay={handlePlayEvent}
                  onPause={handlePauseOrEnd}
                  onEnded={handlePauseOrEnd}
                  onClick={togglePlay}
                />

                {/* Fallback tap-to-play overlay only if browser blocked autoplay */}
                {(!isPlaying && needsUserTap) && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Play wedding video"
                    className="absolute inset-0 flex items-center justify-center bg-[#1a080d]/45 transition hover:bg-[#1a080d]/35"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#e6cda0]/75 bg-[#4a1723]/85 text-[#faf3eb] shadow-lg">
                      <Play className="ml-0.5 h-6 w-6 fill-current" strokeWidth={1.4} />
                    </span>
                  </button>
                )}

                {/* Subtle bottom-right controls (play/pause + voluntary sound toggle) */}
                <div className="absolute right-2.5 bottom-2.5 flex items-center gap-2 sm:right-3 sm:bottom-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause wedding video' : 'Play wedding video'}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e6cda0]/55 bg-[#2a0c15]/75 text-[#faf3eb] touch-manipulation transition hover:bg-[#4a1723]"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" strokeWidth={1.7} aria-hidden />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4" strokeWidth={1.7} aria-hidden />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-label={isVideoMuted ? 'Unmute wedding video' : 'Mute wedding video'}
                    aria-pressed={!isVideoMuted}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e6cda0]/55 bg-[#2a0c15]/75 text-[#faf3eb] touch-manipulation transition hover:bg-[#4a1723]"
                  >
                    {isVideoMuted ? (
                      <VolumeX className="h-4 w-4" strokeWidth={1.7} aria-hidden />
                    ) : (
                      <Volume2 className="h-4 w-4" strokeWidth={1.7} aria-hidden />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 text-center font-serif text-xs italic text-[#6b3a3e]/80 sm:text-sm">
            Video plays automatically as you arrive; tap the speaker icon on the frame for video audio.
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
