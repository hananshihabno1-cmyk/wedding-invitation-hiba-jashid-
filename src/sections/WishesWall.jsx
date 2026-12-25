import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Heart, Loader2, Send } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import LuxuryButton from '../components/LuxuryButton';
import FloralDecor from '../components/FloralDecor';
import { EASE_LUXURY } from '../utils/constants';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const LIKED_STORAGE_KEY = 'hj_liked_wishes';

function readLikedIds() {
  try {
    const raw = localStorage.getItem(LIKED_STORAGE_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveLikedIds(set) {
  try {
    localStorage.setItem(LIKED_STORAGE_KEY, JSON.stringify([...set]));
  } catch {
    // Ignore storage quota errors
  }
}

export default function WishesWall() {
  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [loadError, setLoadError] = useState('');

  const [likedIds, setLikedIds] = useState(readLikedIds);
  const [likingId, setLikingId] = useState(null);

  const [guestName, setGuestName] = useState('');
  const [wishText, setWishText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return undefined;
    let active = true;

    supabase
      .from('wishes')
      .select('id, guest_name, message, likes_count, created_at')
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

  const handleLike = async (wishId) => {
    if (!isSupabaseConfigured || !supabase) return;
    if (likedIds.has(wishId) || likingId === wishId) return;

    setLikingId(wishId);
    try {
      const { data: newCount, error } = await supabase.rpc('increment_wish_like', {
        p_wish_id: wishId,
      });
      if (error) throw error;

      setWishes((prev) =>
        prev.map((w) =>
          w.id === wishId
            ? { ...w, likes_count: typeof newCount === 'number' ? newCount : w.likes_count + 1 }
            : w,
        ),
      );

      setLikedIds((prev) => {
        const next = new Set(prev);
        next.add(wishId);
        saveLikedIds(next);
        return next;
      });
    } catch {
      // Leave count unchanged on failure
    } finally {
      setLikingId(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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
        'Wishes cannot be saved yet because Supabase credentials are not configured in .env.local.',
      );
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await supabase
        .from('wishes')
        .insert({ guest_name: name, message })
        .select('id, guest_name, message, likes_count, created_at')
        .single();

      if (error) throw new Error(error.message);

      setWishes((prev) => [data, ...prev]);
      setGuestName('');
      setWishText('');
      setFormSuccess('Your blessing has been added to the Wishes Wall.');
    } catch (err) {
      setFormError(err.message || 'Unable to submit your wish right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="wishes"
      className="relative w-full overflow-hidden bg-[#f3e4da] px-4 py-20 sm:px-6 sm:py-28"
    >
      <FloralDecor position="top-right" className="w-24 opacity-45 sm:w-36 sm:opacity-60" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <RevealOnScroll className="mb-12 text-center">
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

        {/* Wishes Card Grid */}
        <RevealOnScroll delay={0.1}>
          {!isSupabaseConfigured ? (
            <div className="mx-auto mb-12 flex max-w-lg items-start gap-2.5 rounded-2xl border border-[#b8904d]/40 bg-[#fffcf7]/85 px-5 py-5 text-left text-sm leading-relaxed text-[#6b3a3e] shadow-sm">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#b8904d]" aria-hidden />
              <span>
                The Wishes Wall requires Supabase to store guest messages and likes permanently.
                Configure <code className="font-mono text-xs">VITE_SUPABASE_URL</code> and{' '}
                <code className="font-mono text-xs">VITE_SUPABASE_ANON_KEY</code> and run{' '}
                <code className="font-mono text-xs">supabase/schema.sql</code> to enable live wishes.
              </span>
            </div>
          ) : loading ? (
            <div className="mb-12 flex items-center justify-center gap-2 py-10 text-[#6b3a3e]">
              <Loader2 className="h-5 w-5 animate-spin text-[#b8904d]" aria-hidden />
              <span className="font-serif text-base italic">Loading wishes...</span>
            </div>
          ) : loadError ? (
            <p className="mb-12 text-center font-serif text-sm text-[#8a1c32]">{loadError}</p>
          ) : wishes.length === 0 ? (
            <p className="mb-12 text-center font-serif text-base italic text-[#6b3a3e]">
              Be the first to leave a heartfelt blessing for Hiba &amp; Jashid.
            </p>
          ) : (
            <div className="mb-14 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {wishes.map((wish, idx) => {
                const isLiked = likedIds.has(wish.id);
                return (
                  <motion.article
                    key={wish.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.55,
                      delay: Math.min(idx * 0.05, 0.25),
                      ease: EASE_LUXURY,
                    }}
                    className="group relative flex flex-col justify-between rounded-2xl border border-[#b8904d]/30 bg-[#fffcf7]/90 px-5 py-5 shadow-[0_8px_24px_rgba(74,23,35,0.06)] transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(74,23,35,0.11)]"
                  >
                    <div>
                      <span
                        className="block font-script text-3xl leading-none text-[#b8904d]/55"
                        aria-hidden
                      >
                        &ldquo;
                      </span>
                      <p className="-mt-1 font-serif text-[16px] italic leading-relaxed text-[#4a1723]">
                        {wish.message}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#b8904d]/20 pt-3">
                      <p className="truncate pr-3 font-serif text-xs font-semibold uppercase tracking-[0.2em] text-[#7c5347]">
                        &mdash; {wish.guest_name}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleLike(wish.id)}
                        disabled={isLiked || likingId === wish.id}
                        aria-label={isLiked ? 'Wish liked' : `Like wish from ${wish.guest_name}`}
                        aria-pressed={isLiked}
                        className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition touch-manipulation ${
                          isLiked
                            ? 'border-[#5c1a2e]/40 bg-[#5c1a2e]/10 text-[#5c1a2e]'
                            : 'border-[#b8904d]/35 bg-[#faf3eb] text-[#7c5347] hover:border-[#5c1a2e]/45 hover:text-[#5c1a2e]'
                        }`}
                      >
                        <Heart
                          className={`h-3.5 w-3.5 ${isLiked ? 'fill-[#7a2438] text-[#7a2438]' : ''}`}
                          strokeWidth={1.7}
                          aria-hidden
                        />
                        <span className="font-serif font-semibold tabular-nums">
                          {wish.likes_count || 0}
                        </span>
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </RevealOnScroll>

        {/* Submission Form */}
        <RevealOnScroll delay={0.16}>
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
                  className="vintage-input resize-none"
                  required
                />
              </div>

              {formError && (
                <p role="alert" className="text-center font-serif text-sm font-medium text-[#8a1c32]">
                  {formError}
                </p>
              )}
              {formSuccess && (
                <p role="status" className="text-center font-serif text-sm font-medium text-[#3b5d3e]">
                  {formSuccess}
                </p>
              )}

              <div className="pt-1 text-center">
                <LuxuryButton type="submit" disabled={submitting} className="w-full sm:w-auto">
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
