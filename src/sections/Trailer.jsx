import { useState, useRef } from 'react';
import { Play } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import { ASSETS } from '../utils/constants';

export default function Trailer() {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);

  const handlePlay = () => {
    setPlaying(true);
    videoRef.current?.play();
  };

  return (
    <section id="trailer" className="py-24 px-4 sm:px-6 max-w-4xl mx-auto">
      <RevealOnScroll className="text-center mb-10">
        <p className="font-script text-3xl text-champagne/70 mb-2">our</p>
        <h2 className="font-serif text-2xl tracking-[0.4em] uppercase text-cream">
          Trailer
        </h2>
      </RevealOnScroll>

      <RevealOnScroll delay={0.15}>
        <div className="relative aspect-video w-full overflow-hidden border border-champagne/20 bg-off-black">
          <video
            ref={videoRef}
            src={ASSETS.trailer}
            className="h-full w-full object-cover"
            controls={playing}
            playsInline
            preload="metadata"
          />
          {!playing && (
            <button
              type="button"
              onClick={handlePlay}
              className="absolute inset-0 flex items-center justify-center bg-off-black/50 group"
              aria-label="Play prewedding video"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-champagne/40 bg-wine/40 transition group-hover:border-champagne/70">
                <Play className="w-7 h-7 text-champagne ml-1" strokeWidth={1} fill="currentColor" />
              </span>
            </button>
          )}
        </div>
      </RevealOnScroll>
    </section>
  );
}
