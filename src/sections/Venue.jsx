import { CalendarDays, Clock, MapPin, Navigation } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import FloralDecor from '../components/FloralDecor';
import { ASSETS, VENUE, WEDDING_DISPLAY } from '../utils/constants';

export default function Venue() {
  const directionsUrl = VENUE.getDirectionsUrl();

  return (
    <section
      id="location"
      className="relative w-full overflow-hidden bg-[#faf3eb] px-4 py-20 sm:px-6 sm:py-28"
    >
      <FloralDecor position="top-right" className="w-24 opacity-45 sm:w-36 sm:opacity-60" />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <RevealOnScroll>
          <p className="font-serif text-[11px] font-medium uppercase tracking-[0.34em] text-[#7c5347] sm:text-xs">
            Join Us At
          </p>
          <h2 className="mt-2 font-script text-[clamp(2.7rem,11vw,3.8rem)] leading-tight text-[#4a1723]">
            Location
          </h2>
          <div
            className="mx-auto mt-3 mb-8 h-px w-20 bg-gradient-to-r from-transparent via-[#b8904d]/75 to-transparent"
            aria-hidden
          />
        </RevealOnScroll>

        {/* Date / Day / Time detail strip */}
        <RevealOnScroll delay={0.08}>
          <div className="mx-auto mb-8 grid max-w-lg grid-cols-1 gap-3 rounded-2xl border border-[#b8904d]/32 bg-[#fffcf7]/80 px-4 py-4 shadow-[0_8px_24px_rgba(74,23,35,0.05)] sm:grid-cols-3 sm:gap-2 sm:py-5">
            <div className="flex flex-col items-center justify-center gap-1 border-b border-[#b8904d]/20 pb-3 sm:border-r sm:border-b-0 sm:pb-0">
              <CalendarDays className="h-4 w-4 text-[#b8904d]" strokeWidth={1.6} aria-hidden />
              <span className="font-serif text-[10px] font-medium uppercase tracking-[0.26em] text-[#7c5347]">
                Wedding Date
              </span>
              <span className="font-serif text-base font-semibold text-[#4a1723]">
                {WEDDING_DISPLAY.dateFull}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 border-b border-[#b8904d]/20 pb-3 sm:border-r sm:border-b-0 sm:pb-0">
              <span className="font-script text-lg leading-none text-[#b8904d]" aria-hidden>
                on
              </span>
              <span className="font-serif text-[10px] font-medium uppercase tracking-[0.26em] text-[#7c5347]">
                Day
              </span>
              <span className="font-serif text-base font-semibold text-[#4a1723]">
                {WEDDING_DISPLAY.day}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1">
              <Clock className="h-4 w-4 text-[#b8904d]" strokeWidth={1.6} aria-hidden />
              <span className="font-serif text-[10px] font-medium uppercase tracking-[0.26em] text-[#7c5347]">
                Time
              </span>
              <span className="font-serif text-base font-semibold text-[#4a1723]">
                {WEDDING_DISPLAY.time}
              </span>
            </div>
          </div>
        </RevealOnScroll>

        {/* Hand-drawn architectural sketch of the wedding building */}
        <RevealOnScroll delay={0.14}>
          <div className="mx-auto mb-6 max-w-xl">
            <img
              src={ASSETS.venueSketch}
              alt="Hand-drawn architectural sketch of wedding auditorium"
              draggable={false}
              loading="lazy"
              className="mx-auto h-auto w-full select-none object-contain"
            />
          </div>
        </RevealOnScroll>

        {/* Editable Demo Venue Details */}
        <RevealOnScroll delay={0.18}>
          {VENUE.isDemo && (
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#b8904d]/40 bg-[#f6ece2] px-3 py-1 font-serif text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7c5347]">
              Demo Placeholder — Final Venue Pending
            </span>
          )}
          <h3 className="font-serif text-2xl font-semibold tracking-wide text-[#4a1723] sm:text-3xl">
            {VENUE.name}
          </h3>
          <p className="mx-auto mt-2 flex max-w-md items-start justify-center gap-1.5 font-serif text-[15px] leading-relaxed text-[#6b3a3e] sm:text-base">
            <MapPin
              className="mt-1 h-4 w-4 shrink-0 text-[#5c1a2e]/80"
              strokeWidth={1.7}
              aria-hidden
            />
            <span>
              {VENUE.addressLine1}
              <br />
              {VENUE.addressLine2}
            </span>
          </p>
        </RevealOnScroll>

        {/* Interactive rounded map preview */}
        <RevealOnScroll delay={0.24} className="mt-8">
          <div className="relative mx-auto overflow-hidden rounded-2xl border border-[#b8904d]/45 bg-[#efe3d7] shadow-[0_12px_34px_rgba(74,23,35,0.1)]">
            <div className="relative aspect-[16/10] w-full">
              <iframe
                title={`Map preview for ${VENUE.name}`}
                src={VENUE.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#b8904d]/45 bg-[#fffcf7]/95 px-3 py-1.5 font-serif text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4a1723] shadow-sm transition hover:bg-white"
              >
                <MapPin className="h-3.5 w-3.5 text-[#7a2438]" strokeWidth={1.8} aria-hidden />
                Open in Maps
              </a>
            </div>
          </div>

          <div className="mt-7 flex justify-center">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#b8904d]/45 bg-[#5c1a2e] px-8 py-3 font-serif text-[12px] font-semibold uppercase tracking-[0.24em] text-[#faf3eb] shadow-[0_6px_18px_rgba(74,23,35,0.24)] transition-colors duration-300 touch-manipulation hover:border-[#d4b06a]/70 hover:bg-[#4a1723] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8904d]/60 sm:text-[13px]"
            >
              <Navigation className="h-4 w-4" strokeWidth={1.7} aria-hidden />
              Get Directions
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
