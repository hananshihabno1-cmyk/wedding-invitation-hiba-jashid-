import { CalendarDays, Clock, MapPin, Navigation } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import { ASSETS, VENUE, WEDDING_DISPLAY } from '../utils/constants';

export default function Venue() {
  const directionsUrl = VENUE.getDirectionsUrl();

  return (
    <section
      id="location"
      className="relative w-full overflow-hidden bg-surface-deep px-4 py-22 sm:px-6 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <RevealOnScroll>
          <p className="font-serif text-[12px] font-medium uppercase tracking-[0.32em] text-gold-light sm:text-[13px]">
            Join Us At
          </p>
          <h2 className="mt-2 font-script text-[clamp(2.9rem,12vw,4.2rem)] leading-tight text-cream">
            Location
          </h2>
          <div
            className="mx-auto mt-3 mb-9 h-px w-24 bg-gradient-to-r from-transparent via-gold-light/80 to-transparent"
            aria-hidden
          />
        </RevealOnScroll>

        {/* Date / Day / Time detail strip */}
        <RevealOnScroll delay={0.08}>
          <div className="mx-auto mb-10 grid max-w-xl grid-cols-1 gap-4 rounded-2xl border border-gold-light/34 bg-surface-card/75 px-5 py-5 shadow-[0_12px_32px_rgba(13,8,9,0.34)] sm:grid-cols-3 sm:gap-2 sm:py-6">
            <div className="flex flex-col items-center justify-center gap-1 border-b border-gold-light/20 pb-3.5 sm:border-r sm:border-b-0 sm:pb-0">
              <CalendarDays className="h-4 w-4 text-gold-light" strokeWidth={1.6} aria-hidden />
              <span className="font-serif text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light/90">
                Wedding Date
              </span>
              <span className="font-serif text-lg font-semibold text-cream">
                {WEDDING_DISPLAY.dateFull}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 border-b border-gold-light/20 pb-3.5 sm:border-r sm:border-b-0 sm:pb-0">
              <span className="font-script text-xl leading-none text-gold-light" aria-hidden>
                on
              </span>
              <span className="font-serif text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light/90">
                Day
              </span>
              <span className="font-serif text-lg font-semibold text-cream">
                {WEDDING_DISPLAY.day}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1">
              <Clock className="h-4 w-4 text-gold-light" strokeWidth={1.6} aria-hidden />
              <span className="font-serif text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light/90">
                Time
              </span>
              <span className="font-serif text-lg font-semibold text-cream">
                {WEDDING_DISPLAY.time}
              </span>
            </div>
          </div>
        </RevealOnScroll>

        {/* Hand-drawn architectural sketch of the wedding building */}
        <RevealOnScroll delay={0.14}>
          <div className="mx-auto mb-7 max-w-xl">
            <img
              src={ASSETS.venueSketch}
              alt="Hand-drawn architectural sketch of wedding auditorium"
              draggable={false}
              loading="lazy"
              className="mx-auto h-auto w-full select-none object-contain drop-shadow-[0_12px_28px_rgba(13,8,9,0.4)]"
            />
          </div>
        </RevealOnScroll>

        {/* Editable Demo Venue Details */}
        <RevealOnScroll delay={0.18}>
          {VENUE.isDemo && (
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-gold-light/45 bg-surface-card/80 px-3.5 py-1 font-serif text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Demo Placeholder — Final Venue Pending
            </span>
          )}
          <h3 className="mt-1 font-serif text-2xl font-semibold tracking-wide text-cream sm:text-3xl">
            {VENUE.name}
          </h3>
          <p className="mx-auto mt-2.5 flex max-w-md items-start justify-center gap-2 font-serif text-[16.5px] leading-relaxed text-champagne/92 sm:text-lg">
            <MapPin
              className="mt-1 h-4 w-4 shrink-0 text-gold-light"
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
        <RevealOnScroll delay={0.24} className="mt-9">
          <div className="relative mx-auto overflow-hidden rounded-2xl border border-gold-light/45 bg-surface-card shadow-[0_16px_40px_rgba(13,8,9,0.45)]">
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
                className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-gold-light/60 bg-surface-deep/92 px-3.5 py-1.5 font-serif text-[12px] font-semibold uppercase tracking-[0.18em] text-cream shadow-md transition hover:bg-burgundy"
              >
                <MapPin className="h-3.5 w-3.5 text-gold-light" strokeWidth={1.8} aria-hidden />
                Open in Maps
              </a>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-light/70 bg-burgundy px-8 py-3.5 font-serif text-[13px] font-semibold uppercase tracking-[0.22em] text-cream shadow-[0_8px_22px_rgba(13,8,9,0.45)] transition-colors duration-300 touch-manipulation hover:border-champagne hover:bg-[#6f2239] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light/70 sm:text-[14px]"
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
