import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import FloralDecor from '../components/FloralDecor';
import { ASSETS, WEDDING_DISPLAY } from '../utils/constants';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function Trailer({ onVideoPlay, onVideoStop }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [needsUserTap, setNeedsUserTap] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visible = entry.isIntersecting;

        if (visible) {
          const pending = video.play();
          if (pending && typeof pending.then === 'function') {
            pending
              .then(() => setNeedsUserTap(false))
              .catch(() => setNeedsUserTap(true));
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

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (video && Number.isFinite(video.duration)) {
      setDuration(video.duration);
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    setCurrentTime(video.currentTime);
    if (!duration && Number.isFinite(video.duration) && video.duration > 0) {
      setDuration(video.duration);
    }
  };

  const handleSeek = (e) => {
    const video = videoRef.current;
    if (!video) return;
    const target = Number(e.target.value);
    if (!Number.isFinite(target)) return;
    video.currentTime = target;
    setCurrentTime(target);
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

  const seekPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="save-the-date"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-surface-burgundy px-4 py-22 sm:px-6 sm:py-28"
    >
      {/* Single subtle strategic floral accent */}
      <FloralDecor position="bottom-right" className="w-24 opacity-35 sm:w-32 sm:opacity-45" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <RevealOnScroll className="mb-10 text-center sm:mb-12">
          <p className="font-serif text-[12px] font-medium uppercase tracking-[0.32em] text-gold-light sm:text-[13px]">
            {WEDDING_DISPLAY.shortDate}
          </p>
          <h2 className="mt-2 font-script text-[clamp(2.9rem,12vw,4.2rem)] leading-tight text-cream">
            Save the Date
          </h2>
          <div
            className="mx-auto mt-3 h-px w-24 bg-gradient-to-r from-transparent via-gold-light/80 to-transparent"
            aria-hidden
          />
        </RevealOnScroll>

        <RevealOnScroll delay={0.12}>
          {/* Decorative vintage double-bordered frame */}
          <div className="relative mx-auto rounded-2xl border border-gold-light/48 bg-surface-deep/90 p-2.5 shadow-[0_18px_46px_rgba(13,8,9,0.5)] sm:p-4">
            <div className="relative rounded-xl border border-gold-light/22 p-1.5 sm:p-2">
              <span
                className="pointer-events-none absolute -top-1 -left-1 h-2.5 w-2.5 rotate-45 border border-gold-light bg-surface-burgundy"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute -top-1 -right-1 h-2.5 w-2.5 rotate-45 border border-gold-light bg-surface-burgundy"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute -bottom-1 -left-1 h-2.5 w-2.5 rotate-45 border border-gold-light bg-surface-burgundy"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute -bottom-1 -right-1 h-2.5 w-2.5 rotate-45 border border-gold-light bg-surface-burgundy"
                aria-hidden
              />

              {/* Preserves trailer.mp4 original 1280×720 (16:9) aspect ratio */}
              <div className="relative aspect-video w-full overflow-hidden rounded-t-lg bg-[#14070b]">
                <video
                  ref={videoRef}
                  src={ASSETS.trailer}
                  className="h-full w-full cursor-pointer object-contain"
                  muted={isVideoMuted}
                  playsInline
                  preload="metadata"
                  onPlay={handlePlayEvent}
                  onPause={handlePauseOrEnd}
                  onEnded={handlePauseOrEnd}
                  onLoadedMetadata={handleLoadedMetadata}
                  onTimeUpdate={handleTimeUpdate}
                  onClick={togglePlay}
                />

                {/* Fallback tap-to-play overlay only if browser blocked autoplay */}
                {!isPlaying && needsUserTap && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Play wedding video"
                    className="absolute inset-0 flex cursor-pointer items-center justify-center bg-[#14070b]/50 transition hover:bg-[#14070b]/35"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-light/80 bg-burgundy/90 text-cream shadow-lg">
                      <Play className="ml-0.5 h-6 w-6 fill-current" strokeWidth={1.4} />
                    </span>
                  </button>
                )}
              </div>

              {/* Clean vintage video navigation & seek bar directly below the video */}
              <div className="flex items-center gap-2.5 rounded-b-lg border-t border-gold-light/20 bg-[#1e0a10] px-3 py-2.5 sm:gap-3.5 sm:px-4">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause wedding video' : 'Play wedding video'}
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gold-light/50 bg-burgundy/80 text-cream transition touch-manipulation hover:border-champagne hover:bg-burgundy"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" strokeWidth={1.7} aria-hidden />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4" strokeWidth={1.7} aria-hidden />
                  )}
                </button>

                <span className="w-9 shrink-0 text-right font-serif text-[12px] text-champagne tabular-nums sm:text-[13px]">
                  {formatTime(currentTime)}
                </span>

                <input
                  type="range"
                  aria-label="Seek video timeline"
                  min={0}
                  max={duration > 0 ? duration : 100}
                  step={0.1}
                  value={Math.min(currentTime, duration > 0 ? duration : 100)}
                  onChange={handleSeek}
                  className="video-scrubber flex-1"
                  style={{ '--seek-pct': `${seekPct}%` }}
                />

                <span className="w-9 shrink-0 font-serif text-[12px] text-champagne/80 tabular-nums sm:text-[13px]">
                  {formatTime(duration)}
                </span>

                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label={isVideoMuted ? 'Unmute wedding video' : 'Mute wedding video'}
                  aria-pressed={!isVideoMuted}
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gold-light/50 bg-burgundy/80 text-cream transition touch-manipulation hover:border-champagne hover:bg-burgundy"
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

          <p className="mt-5 text-center font-serif text-[14px] italic text-champagne/82 sm:text-[15px]">
            Drag the timeline to jump anywhere in the video, or tap the speaker icon for video audio.
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
