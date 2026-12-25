import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Send,
} from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import LuxuryButton from '../components/LuxuryButton';
import FloralDecor from '../components/FloralDecor';
import { EASE_LUXURY } from '../utils/constants';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

function formatSubmitError(err) {
  const msg = err?.message || '';
  if (/row-level security/i.test(msg)) {
    return 'Your wish could not be saved due to database permission settings. Please try again later.';
  }
  return msg || 'Unable to submit your wish right now. Please try again.';
}

export default function WishesWall() {
  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [loadError, setLoadError] = useState('');

  const [guestName, setGuestName] = useState('');
  const [wishText, setWishText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  const [activeIndex, setActiveIndex] = useState(0);

  // Synchronous ref guard prevents rapid double-tap duplicate inserts
  const inFlightRef = useRef(false);
  const trackRef = useRef(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const loadApprovedWishes = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) return;
    const { data, error } = await supabase
      .from('wishes')
      .select('id, guest_name, message, created_at')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .limit(60);

    if (!mountedRef.current) return;
    if (error) {
      setLoadError(error.message || 'Unable to load wishes right now.');
    } else {
      setLoadError('');
      setWishes(data || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return undefined;
    let active = true;

    supabase
      .from('wishes')
      .select('id, guest_name, message, created_at')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .limit(60)
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setLoadError(error.message || 'Unable to load wishes right now.');
        } else {
          setWishes(data || []);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setLoadError(err?.message || 'Unable to load wishes right now.');
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // Track active card index smoothly from native horizontal scroll position
  useEffect(() => {
    const track = trackRef.current;
    if (!track || wishes.length === 0) return undefined;

    const handleScroll = () => {
      const cards = track.querySelectorAll('[data-wish-card]');
      if (!cards.length) return;
      const trackRect = track.getBoundingClientRect();
      const centerX = trackRect.left + trackRect.width / 2;

      let closestIdx = 0;
      let closestDist = Infinity;
      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const dist = Math.abs(cardCenter - centerX);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      setActiveIndex(closestIdx);
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => track.removeEventListener('scroll', handleScroll);
  }, [wishes.length]);

  const scrollToCard = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(wishes.length - 1, index));
    const card = track.querySelectorAll('[data-wish-card]')[clamped];
    if (!card) return;
    card.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
    setActiveIndex(clamped);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (inFlightRef.current) return;

    setFormError('');
    setFormSuccess('');

    const name = guestName.trim();
    const message = wishText.trim();

    if (!name) {
      setFormError('Please enter your name.');
      return;
    }
    if (!message) {
      setFormError('Please write your wishes before submitting.');
      return;
    }
    if (!isSupabaseConfigured || !supabase) {
      setFormError(
        'Wishes service is currently unavailable. Please configure Supabase credentials.',
      );
      return;
    }

    inFlightRef.current = true;
    setSubmitting(true);

    try {
      // Submit strictly guest_name & message so Supabase applies its default status ('approved').
      const { error } = await supabase.from('wishes').insert({
        guest_name: name,
        message,
      });

      if (error) {
        throw error;
      }

      setGuestName('');
      setWishText('');
      setFormSuccess('Thank you! Your wish is now displayed on the wall.');

      // Refresh only the carousel from Supabase without reloading the page
      await loadApprovedWishes();
      requestAnimationFrame(() => {
        trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
        setActiveIndex(0);
      });
    } catch (err) {
      setFormError(formatSubmitError(err));
    } finally {
      inFlightRef.current = false;
      setSubmitting(false);
    }
  };

  const showNav = wishes.length > 1;
  const maxDots = 7;
  const dotCount = Math.min(wishes.length, maxDots);

  return (
    <section
      id="wishes"
      className="relative w-full overflow-hidden bg-[#f3e4da] py-20 sm:py-28"
    >
      <FloralDecor position="top-right" className="w-24 opacity-45 sm:w-36 sm:opacity-60" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <RevealOnScroll className="mb-10 px-4 text-center sm:mb-12 sm:px-6">
          <p className="font-serif text-[11px] font-medium uppercase tracking-[0.34em] text-[#7c5347] sm:text-xs">
            Blessings &amp; Prayers
          </p>
          <h2 className="mt-2 font-script text-[clamp(2.7rem,11vw,3.8rem)] leading-tight text-[#4a1723]">
            Wishes Wall
          </h2>
          <div
            className="mx-auto mt-3 h-px w-20 bg-gradient-to-r from-transparent via-[#b8904d]/75 to-transparent"
            aria-hidden
          />
        </RevealOnScroll>

        {/* Horizontal Swipeable Approved Wishes Carousel */}
        <RevealOnScroll delay={0.1} className="mb-12 sm:mb-14">
          {!isSupabaseConfigured ? (
            <div className="mx-4 flex max-w-lg items-start gap-2.5 rounded-2xl border border-[#b8904d]/40 bg-[#fffcf7]/85 px-5 py-5 text-left text-sm leading-relaxed text-[#6b3a3e] shadow-sm sm:mx-auto">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#b8904d]" aria-hidden />
              <span>
                Supabase backend is not configured. Add{' '}
                <code className="font-mono text-xs">VITE_SUPABASE_URL</code> and{' '}
                <code className="font-mono text-xs">VITE_SUPABASE_PUBLISHABLE_KEY</code> to load
                and save wishes.
              </span>
            </div>
          ) : loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-[#6b3a3e]">
              <Loader2 className="h-5 w-5 animate-spin text-[#b8904d]" aria-hidden />
              <span className="font-serif text-base italic">Loading wishes...</span>
            </div>
          ) : loadError ? (
            <p className="px-6 py-8 text-center font-serif text-sm text-[#8a1c32]">{loadError}</p>
          ) : wishes.length === 0 ? (
            <div className="mx-auto max-w-md px-6 py-8 text-center">
              <p className="font-serif text-base italic text-[#6b3a3e]">
                Be the first to leave a heartfelt blessing for Hiba &amp; Jashid.
              </p>
            </div>
          ) : (
            <div className="relative">
              {/* Desktop subtle navigation arrows */}
              {showNav && (
                <>
                  <button
                    type="button"
                    onClick={() => scrollToCard(activeIndex - 1)}
                    disabled={activeIndex <= 0}
                    aria-label="Previous wish"
                    className="absolute top-1/2 left-2 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#b8904d]/45 bg-[#fffcf7]/92 text-[#4a1723] shadow-md transition hover:border-[#5c1a2e]/50 hover:bg-white disabled:opacity-35 disabled:cursor-default sm:flex"
                  >
                    <ChevronLeft className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToCard(activeIndex + 1)}
                    disabled={activeIndex >= wishes.length - 1}
                    aria-label="Next wish"
                    className="absolute top-1/2 right-2 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#b8904d]/45 bg-[#fffcf7]/92 text-[#4a1723] shadow-md transition hover:border-[#5c1a2e]/50 hover:bg-white disabled:opacity-35 disabled:cursor-default sm:flex"
                  >
                    <ChevronRight className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                  </button>
                </>
              )}

              {/* Scroll-snap horizontal track (fixed compact height; peeks next card on mobile) */}
              <div
                ref={trackRef}
                role="region"
                aria-label="Wedding wishes carousel"
                className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-[8vw] pt-2 pb-4 scrollbar-hide touch-pan-x sm:px-14 sm:gap-5"
              >
                {wishes.map((wish) => (
                  <motion.article
                    key={wish.id}
                    data-wish-card
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: EASE_LUXURY }}
                    className="relative flex h-[220px] w-[78vw] max-w-[320px] shrink-0 snap-center flex-col justify-between rounded-2xl border border-[#b8904d]/38 bg-[#fffcf7] px-6 py-5 shadow-[0_10px_28px_rgba(74,23,35,0.08)] sm:h-[228px] sm:w-[330px]"
                  >
                    {/* Delicate vintage inner stationery hairline */}
                    <span
                      className="pointer-events-none absolute inset-1.5 rounded-[12px] border border-[#5c1a2e]/10"
                      aria-hidden
                    />

                    {/* Subtle decorative top corner accent */}
                    <span
                      className="pointer-events-none absolute top-2.5 right-3 font-script text-2xl leading-none text-[#b8904d]/45"
                      aria-hidden
                    >
                      &rdquo;
                    </span>

                    <div className="relative z-10 flex min-h-0 flex-1 flex-col">
                      <span
                        className="font-script text-3xl leading-[0.8] text-[#b8904d]/60"
                        aria-hidden
                      >
                        &ldquo;
                      </span>
                      <p className="mt-1.5 overflow-y-auto pr-1 font-serif text-[16.5px] italic leading-relaxed text-[#4a1723] scrollbar-hide sm:text-[17px]">
                        {wish.message}
                      </p>
                    </div>

                    <div className="relative z-10 mt-3 border-t border-[#b8904d]/25 pt-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate font-serif text-xs font-semibold uppercase tracking-[0.22em] text-[#7c5347]">
                          &mdash; {wish.guest_name}
                        </p>
                        <span
                          className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#b8904d]/60"
                          aria-hidden
                        />
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>

              {/* Compact pagination dots & counter */}
              {showNav && (
                <div className="mt-2 flex items-center justify-center gap-2">
                  {Array.from({ length: dotCount }, (_, i) => {
                    const targetIdx =
                      wishes.length > maxDots
                        ? Math.round((i / (maxDots - 1)) * (wishes.length - 1))
                        : i;
                    const isActive =
                      wishes.length > maxDots
                        ? Math.round((activeIndex / (wishes.length - 1)) * (maxDots - 1)) === i
                        : activeIndex === i;

                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => scrollToCard(targetIdx)}
                        aria-label={`View wish ${targetIdx + 1} of ${wishes.length}`}
                        aria-current={isActive ? 'true' : undefined}
                        className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                          isActive
                            ? 'w-5 bg-[#5c1a2e]'
                            : 'w-1.5 bg-[#b8904d]/45 hover:bg-[#5c1a2e]/50'
                        }`}
                      />
                    );
                  })}
                  <span className="ml-2 font-serif text-[11px] tracking-[0.18em] text-[#7c5347] tabular-nums">
                    {Math.min(activeIndex + 1, wishes.length)} / {wishes.length}
                  </span>
                </div>
              )}
            </div>
          )}
        </RevealOnScroll>

        {/* Submission Form */}
        <RevealOnScroll delay={0.16} className="px-4 sm:px-6">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto max-w-lg rounded-2xl border border-[#b8904d]/40 bg-[#fffcf7]/92 px-5 py-7 shadow-[0_12px_34px_rgba(74,23,35,0.07)] sm:px-8"
          >
            <h3 className="mb-5 text-center font-serif text-xl font-semibold text-[#4a1723]">
              Leave a Blessing
            </h3>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="wish-name"
                  className="mb-1.5 block font-serif text-xs font-semibold uppercase tracking-[0.22em] text-[#6b3a3e]"
                >
                  Guest Name
                </label>
                <input
                  id="wish-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Your name"
                  maxLength={80}
                  disabled={submitting}
                  className="vintage-input"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="wish-message"
                  className="mb-1.5 block font-serif text-xs font-semibold uppercase tracking-[0.22em] text-[#6b3a3e]"
                >
                  Write Your Wishes
                </label>
                <textarea
                  id="wish-message"
                  rows={3}
                  value={wishText}
                  onChange={(e) => setWishText(e.target.value)}
                  placeholder="Share your prayers, love, and wishes for the couple..."
                  maxLength={500}
                  disabled={submitting}
                  className="vintage-input resize-none"
                  required
                />
              </div>

              {formError && (
                <p role="alert" className="text-center font-serif text-sm font-medium text-[#8a1c32]">
                  {formError}
                </p>
              )}

              <AnimatePresence>
                {formSuccess && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.35, ease: EASE_LUXURY }}
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#b8904d]/35 bg-[#f6ece2] px-4 py-2.5 text-center"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1, type: 'spring', stiffness: 320, damping: 20 }}
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5c1a2e] text-[#faf3eb]"
                      aria-hidden
                    >
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </motion.span>
                    <span className="font-serif text-sm font-medium text-[#4a1723]">
                      {formSuccess}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pt-1 text-center">
                <LuxuryButton
                  type="submit"
                  disabled={submitting || !isSupabaseConfigured}
                  className="w-full sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                      Posting...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden />
                      Send Wishes
                    </>
                  )}
                </LuxuryButton>
              </div>
            </div>
          </form>
        </RevealOnScroll>
      </div>
    </section>
  );
}
