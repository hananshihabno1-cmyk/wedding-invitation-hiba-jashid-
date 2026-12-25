import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2, Minus, Plus, Ticket, AlertCircle } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import LuxuryButton from '../components/LuxuryButton';
import TicketModal from '../components/TicketModal';
import { EASE_LUXURY, RSVP_CONFIG } from '../utils/constants';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

export default function RSVP() {
  const [attending, setAttending] = useState(null); // true | false | null
  const [fullName, setFullName] = useState('');
  const [memberCount, setMemberCount] = useState(1);
  const [declineReason, setDeclineReason] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [savedRecord, setSavedRecord] = useState(null); // { attending, fullName, memberCount }
  const [ticketOpen, setTicketOpen] = useState(false);

  // Synchronous ref guard prevents rapid double-tap duplicate inserts
  const inFlightRef = useRef(false);

  const adjustMembers = (delta) => {
    setMemberCount((prev) =>
      Math.max(1, Math.min(RSVP_CONFIG.maxMembers, Number(prev || 1) + delta)),
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (inFlightRef.current || savedRecord) return;
    setError('');

    if (attending === null) {
      setError('Please select whether you will be joining us.');
      return;
    }

    const trimmedName = fullName.trim();
    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }

    const parsedCount = Number(memberCount);
    if (
      attending &&
      (!Number.isInteger(parsedCount) || parsedCount < 1 || parsedCount > RSVP_CONFIG.maxMembers)
    ) {
      setError(`Please enter a valid number of attending members (1–${RSVP_CONFIG.maxMembers}).`);
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      setError('RSVP service is currently unavailable. Please configure Supabase credentials.');
      return;
    }

    const finalMemberCount = attending ? parsedCount : 0;
    const finalDeclineReason = attending ? null : declineReason.trim() || null;

    inFlightRef.current = true;
    setSubmitting(true);

    try {
      // Do NOT chain .select() — public RSVP SELECT access is intentionally restricted by RLS.
      const { error: insertError } = await supabase.from('rsvps').insert({
        guest_name: trimmedName,
        attending,
        member_count: finalMemberCount,
        decline_reason: finalDeclineReason,
      });

      if (insertError) {
        throw new Error(insertError.message || 'Unable to save your RSVP right now.');
      }

      setSavedRecord({
        attending,
        fullName: trimmedName,
        memberCount: finalMemberCount,
      });

      // Show animated confirmation ticket modal only after successful submission
      if (attending) {
        setTicketOpen(true);
      }
    } catch (err) {
      setError(err?.message || 'Something went wrong while submitting your response.');
      inFlightRef.current = false;
    } finally {
      setSubmitting(false);
    }
  };

  const showForm = !savedRecord;

  return (
    <section
      id="rsvp"
      className="relative w-full overflow-hidden bg-surface-deep px-4 py-22 sm:px-6 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-lg">
        <RevealOnScroll className="mb-10 text-center">
          <p className="font-serif text-[12px] font-medium uppercase tracking-[0.32em] text-gold-light sm:text-[13px]">
            RSVP
          </p>
          <h2 className="mt-2 font-script text-[clamp(2.9rem,12vw,4rem)] leading-tight text-cream">
            {RSVP_CONFIG.heading}
          </h2>
          <div
            className="mx-auto mt-3 mb-4 h-px w-24 bg-gradient-to-r from-transparent via-gold-light/80 to-transparent"
            aria-hidden
          />
          <p className="mx-auto max-w-md font-serif text-[16.5px] leading-relaxed text-champagne/92 sm:text-lg">
            {RSVP_CONFIG.supportingText}
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.12}>
          <div className="relative rounded-2xl border border-gold-light/38 bg-surface-card/80 px-5 py-8 shadow-[0_16px_42px_rgba(13,8,9,0.4)] sm:px-8 sm:py-10">
            <span
              className="pointer-events-none absolute inset-1.5 rounded-[12px] border border-gold-light/14"
              aria-hidden
            />

            <div className="relative z-10">
              {!isSupabaseConfigured && (
                <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-gold-light/40 bg-surface-deep/75 px-3.5 py-3 text-left text-[14px] leading-snug text-champagne">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden />
                  <span>
                    Supabase backend is not configured. Add{' '}
                    <code className="font-mono text-[12px] text-cream">VITE_SUPABASE_URL</code> and{' '}
                    <code className="font-mono text-[12px] text-cream">VITE_SUPABASE_PUBLISHABLE_KEY</code> to
                    enable RSVP submissions.
                  </span>
                </div>
              )}

              <AnimatePresence mode="wait">
                {showForm ? (
                  <motion.form
                    key="rsvp-form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASE_LUXURY }}
                    className="space-y-6"
                  >
                    {/* First question */}
                    <div>
                      <p className="mb-3.5 text-center font-serif text-xl font-semibold text-cream">
                        Will you be joining us?
                      </p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <button
                          type="button"
                          disabled={submitting}
                          onClick={() => {
                            setAttending(true);
                            setError('');
                          }}
                          aria-pressed={attending === true}
                          className={`cursor-pointer rounded-xl border px-4 py-3.5 font-serif text-[14px] font-semibold uppercase tracking-[0.16em] transition touch-manipulation disabled:opacity-55 ${
                            attending === true
                              ? 'border-gold-light bg-burgundy text-cream shadow-[0_0_0_1px_rgba(212,175,106,0.5)]'
                              : 'border-gold-light/32 bg-surface-deep/60 text-champagne hover:border-gold-light/70 hover:text-cream'
                          }`}
                        >
                          Joyfully Accept
                        </button>
                        <button
                          type="button"
                          disabled={submitting}
                          onClick={() => {
                            setAttending(false);
                            setError('');
                          }}
                          aria-pressed={attending === false}
                          className={`cursor-pointer rounded-xl border px-4 py-3.5 font-serif text-[14px] font-semibold uppercase tracking-[0.16em] transition touch-manipulation disabled:opacity-55 ${
                            attending === false
                              ? 'border-gold-light bg-burgundy text-cream shadow-[0_0_0_1px_rgba(212,175,106,0.5)]'
                              : 'border-gold-light/32 bg-surface-deep/60 text-champagne hover:border-gold-light/70 hover:text-cream'
                          }`}
                        >
                          Regretfully Decline
                        </button>
                      </div>
                    </div>

                    {/* Conditional fields */}
                    <AnimatePresence mode="wait">
                      {attending === true && (
                        <motion.div
                          key="accept-fields"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.32, ease: EASE_LUXURY }}
                          className="space-y-4 overflow-hidden pt-1"
                        >
                          <div>
                            <label
                              htmlFor="rsvp-name"
                              className="mb-1.5 block font-serif text-[12.5px] font-semibold uppercase tracking-[0.22em] text-gold-light"
                            >
                              Full Name *
                            </label>
                            <input
                              id="rsvp-name"
                              type="text"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              placeholder="Enter your full name"
                              maxLength={120}
                              autoComplete="name"
                              disabled={submitting}
                              className="vintage-input"
                              required
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="rsvp-members"
                              className="mb-1.5 block font-serif text-[12.5px] font-semibold uppercase tracking-[0.22em] text-gold-light"
                            >
                              Number of Members Attending *
                            </label>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => adjustMembers(-1)}
                                disabled={submitting || memberCount <= 1}
                                aria-label="Decrease member count"
                                className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-gold-light/38 bg-surface-deep/75 text-cream transition hover:border-gold-light hover:bg-burgundy disabled:opacity-40 touch-manipulation"
                              >
                                <Minus size={17} />
                              </button>
                              <input
                                id="rsvp-members"
                                type="number"
                                min={1}
                                max={RSVP_CONFIG.maxMembers}
                                value={memberCount}
                                disabled={submitting}
                                onChange={(e) => {
                                  const raw = e.target.value;
                                  if (raw === '') {
                                    setMemberCount('');
                                    return;
                                  }
                                  const val = parseInt(raw, 10);
                                  if (!Number.isNaN(val)) {
                                    setMemberCount(Math.max(1, Math.min(RSVP_CONFIG.maxMembers, val)));
                                  }
                                }}
                                className="vintage-input text-center font-semibold tabular-nums"
                                required
                              />
                              <button
                                type="button"
                                onClick={() => adjustMembers(1)}
                                disabled={submitting || memberCount >= RSVP_CONFIG.maxMembers}
                                aria-label="Increase member count"
                                className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-gold-light/38 bg-surface-deep/75 text-cream transition hover:border-gold-light hover:bg-burgundy disabled:opacity-40 touch-manipulation"
                              >
                                <Plus size={17} />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {attending === false && (
                        <motion.div
                          key="decline-fields"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.32, ease: EASE_LUXURY }}
                          className="space-y-4 overflow-hidden pt-1"
                        >
                          <div>
                            <label
                              htmlFor="rsvp-decline-name"
                              className="mb-1.5 block font-serif text-[12.5px] font-semibold uppercase tracking-[0.22em] text-gold-light"
                            >
                              Full Name *
                            </label>
                            <input
                              id="rsvp-decline-name"
                              type="text"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              placeholder="Enter your full name"
                              maxLength={120}
                              autoComplete="name"
                              disabled={submitting}
                              className="vintage-input"
                              required
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="rsvp-decline-msg"
                              className="mb-1.5 block font-serif text-[12.5px] font-semibold uppercase tracking-[0.22em] text-gold-light"
                            >
                              Reason / Message (Optional)
                            </label>
                            <textarea
                              id="rsvp-decline-msg"
                              rows={3}
                              value={declineReason}
                              onChange={(e) => setDeclineReason(e.target.value)}
                              placeholder="Share a warm note or reason if you wish..."
                              maxLength={600}
                              disabled={submitting}
                              className="vintage-input resize-none"
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {error && (
                      <p role="alert" className="text-center font-serif text-[15px] font-medium text-[#f2b3a8]">
                        {error}
                      </p>
                    )}

                    <div className="pt-2 text-center">
                      <LuxuryButton
                        type="submit"
                        disabled={submitting || attending === null || !isSupabaseConfigured}
                        className="w-full sm:w-auto"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                            Sending...
                          </>
                        ) : attending === false ? (
                          'Send Response'
                        ) : (
                          'Confirm & View Tickets'
                        )}
                      </LuxuryButton>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="rsvp-success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: EASE_LUXURY }}
                    className="space-y-4 text-center"
                  >
                    <motion.span
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.4, ease: EASE_LUXURY }}
                      className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold-light/70 bg-burgundy text-cream"
                    >
                      <Check className="h-5 w-5" strokeWidth={2} aria-hidden />
                    </motion.span>

                    <h3 className="font-serif text-2xl font-semibold text-cream sm:text-3xl">
                      {savedRecord.attending
                        ? `Thank you, ${savedRecord.fullName}!`
                        : `We'll miss you, ${savedRecord.fullName}`}
                    </h3>

                    <p className="font-serif text-[16.5px] leading-relaxed text-champagne">
                      {savedRecord.attending
                        ? `Your RSVP has been confirmed for ${savedRecord.memberCount} ${
                            savedRecord.memberCount === 1 ? 'attendee' : 'attendees'
                          }.`
                        : 'Your response has been recorded. Thank you for letting us know.'}
                    </p>

                    {savedRecord.attending && (
                      <div className="inline-flex items-center gap-2 rounded-full border border-gold-light/55 bg-surface-deep/80 px-4 py-1.5 font-serif text-[13px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                        Confirmed Attendees: {savedRecord.memberCount}
                      </div>
                    )}

                    {savedRecord.attending && (
                      <div className="pt-2">
                        <LuxuryButton type="button" onClick={() => setTicketOpen(true)}>
                          <Ticket className="h-4 w-4" strokeWidth={1.7} aria-hidden />
                          View {savedRecord.memberCount}{' '}
                          {savedRecord.memberCount === 1 ? 'Ticket' : 'Tickets'}
                        </LuxuryButton>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      {savedRecord?.attending && (
        <TicketModal
          open={ticketOpen}
          onClose={() => setTicketOpen(false)}
          guestName={savedRecord.fullName}
          memberCount={savedRecord.memberCount}
          isPreview={false}
        />
      )}
    </section>
  );
}
