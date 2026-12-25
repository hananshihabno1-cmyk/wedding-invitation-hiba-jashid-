import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Edit3, Loader2, Minus, Plus, Ticket, AlertCircle } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import LuxuryButton from '../components/LuxuryButton';
import TicketModal from '../components/TicketModal';
import FloralDecor from '../components/FloralDecor';
import { EASE_LUXURY, RSVP_CONFIG } from '../utils/constants';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

export default function RSVP() {
  const [attending, setAttending] = useState(null); // true | false | null
  const [fullName, setFullName] = useState('');
  const [memberCount, setMemberCount] = useState(1);
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [savedRecord, setSavedRecord] = useState(null); // { id, editToken, persisted, attending, fullName, memberCount, message }
  const [isEditing, setIsEditing] = useState(false);
  const [ticketOpen, setTicketOpen] = useState(false);

  const adjustMembers = (delta) => {
    setMemberCount((prev) =>
      Math.max(1, Math.min(RSVP_CONFIG.maxMembers, prev + delta)),
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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

    const safeCount = attending ? Math.max(1, Math.min(RSVP_CONFIG.maxMembers, Number(memberCount) || 0)) : 0;
    if (attending && (!Number.isInteger(safeCount) || safeCount < 1)) {
      setError('Please enter a valid number of attending members.');
      return;
    }

    setSubmitting(true);
    try {
      if (!isSupabaseConfigured || !supabase) {
        // Honest unconfigured state — never pretend the response was saved permanently.
        setSavedRecord({
          id: null,
          editToken: null,
          persisted: false,
          attending,
          fullName: trimmedName,
          memberCount: safeCount,
          message: message.trim(),
        });
        setIsEditing(false);
        if (attending) setTicketOpen(true);
        return;
      }

      if (savedRecord?.id && savedRecord?.editToken) {
        const { data: updated, error: rpcError } = await supabase.rpc(
          'update_rsvp_response',
          {
            p_id: savedRecord.id,
            p_edit_token: savedRecord.editToken,
            p_guest_name: trimmedName,
            p_attending: attending,
            p_member_count: safeCount,
            p_message: message.trim() || null,
          },
        );
        if (rpcError || !updated) {
          throw new Error(rpcError?.message || 'Unable to update your RSVP right now.');
        }
        setSavedRecord({
          ...savedRecord,
          persisted: true,
          attending,
          fullName: trimmedName,
          memberCount: safeCount,
          message: message.trim(),
        });
      } else {
        const { data, error: rpcError } = await supabase.rpc('submit_rsvp_response', {
          p_guest_name: trimmedName,
          p_attending: attending,
          p_member_count: safeCount,
          p_message: message.trim() || null,
        });
        if (rpcError) {
          throw new Error(rpcError.message || 'Unable to save your RSVP right now.');
        }
        const row = Array.isArray(data) ? data[0] : data;
        setSavedRecord({
          id: row?.id || null,
          editToken: row?.edit_token || null,
          persisted: true,
          attending,
          fullName: trimmedName,
          memberCount: safeCount,
          message: message.trim(),
        });
      }

      setIsEditing(false);
      if (attending) setTicketOpen(true);
    } catch (err) {
      setError(err.message || 'Something went wrong while submitting your response.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setError('');
  };

  const showForm = !savedRecord || isEditing;

  return (
    <section
      id="rsvp"
      className="relative w-full overflow-hidden bg-[#faf3eb] px-4 py-20 sm:px-6 sm:py-28"
    >
      <FloralDecor position="top-left" className="w-24 opacity-45 sm:w-36 sm:opacity-60" />

      <div className="relative z-10 mx-auto max-w-lg">
        <RevealOnScroll className="mb-10 text-center">
          <p className="font-serif text-[11px] font-medium uppercase tracking-[0.34em] text-[#7c5347] sm:text-xs">
            RSVP
          </p>
          <h2 className="mt-2 font-script text-[clamp(2.5rem,10vw,3.5rem)] leading-tight text-[#4a1723]">
            {RSVP_CONFIG.heading}
          </h2>
          <div
            className="mx-auto mt-3 mb-4 h-px w-20 bg-gradient-to-r from-transparent via-[#b8904d]/75 to-transparent"
            aria-hidden
          />
          <p className="mx-auto max-w-md font-serif text-[15px] leading-relaxed text-[#6b3a3e] sm:text-base">
            {RSVP_CONFIG.supportingText}
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.12}>
          <div className="relative rounded-2xl border border-[#b8904d]/40 bg-[#fffcf7]/90 px-5 py-7 shadow-[0_14px_38px_rgba(74,23,35,0.07)] sm:px-8 sm:py-9">
            <span
              className="pointer-events-none absolute inset-1.5 rounded-[12px] border border-[#5c1a2e]/10"
              aria-hidden
            />

            <div className="relative z-10">
              {!isSupabaseConfigured && (
                <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#b8904d]/45 bg-[#f6ece2] px-3.5 py-3 text-left text-[13px] leading-snug text-[#6b3a3e]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#b8904d]" aria-hidden />
                  <span>
                    Supabase backend is not configured yet. Add <code className="font-mono text-[11px]">VITE_SUPABASE_URL</code> and{' '}
                    <code className="font-mono text-[11px]">VITE_SUPABASE_ANON_KEY</code> to save responses permanently.
                    Submitting now previews tickets without saving to a database.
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
                      <p className="mb-3 text-center font-serif text-lg font-semibold text-[#4a1723]">
                        Will you be joining us?
                      </p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <button
                          type="button"
                          onClick={() => {
                            setAttending(true);
                            setError('');
                          }}
                          aria-pressed={attending === true}
                          className={`cursor-pointer rounded-xl border px-4 py-3.5 font-serif text-sm font-semibold uppercase tracking-[0.18em] transition touch-manipulation ${
                            attending === true
                              ? 'border-[#5c1a2e] bg-[#5c1a2e] text-[#faf3eb] shadow-md'
                              : 'border-[#5c1a2e]/25 bg-[#faf3eb]/70 text-[#4a1723] hover:border-[#5c1a2e]/55'
                          }`}
                        >
                          Joyfully Accept
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAttending(false);
                            setError('');
                          }}
                          aria-pressed={attending === false}
                          className={`cursor-pointer rounded-xl border px-4 py-3.5 font-serif text-sm font-semibold uppercase tracking-[0.18em] transition touch-manipulation ${
                            attending === false
                              ? 'border-[#5c1a2e] bg-[#4a1723] text-[#faf3eb] shadow-md'
                              : 'border-[#5c1a2e]/25 bg-[#faf3eb]/70 text-[#4a1723] hover:border-[#5c1a2e]/55'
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
                              className="mb-1.5 block font-serif text-xs font-semibold uppercase tracking-[0.22em] text-[#6b3a3e]"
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
                              className="vintage-input"
                              required
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="rsvp-members"
                              className="mb-1.5 block font-serif text-xs font-semibold uppercase tracking-[0.22em] text-[#6b3a3e]"
                            >
                              Number of Members Attending *
                            </label>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => adjustMembers(-1)}
                                disabled={memberCount <= 1}
                                aria-label="Decrease member count"
                                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#5c1a2e]/25 bg-[#faf3eb] text-[#4a1723] transition hover:border-[#5c1a2e]/60 disabled:opacity-40 touch-manipulation"
                              >
                                <Minus size={16} />
                              </button>
                              <input
                                id="rsvp-members"
                                type="number"
                                min={1}
                                max={RSVP_CONFIG.maxMembers}
                                value={memberCount}
                                onChange={(e) => {
                                  const val = parseInt(e.target.value, 10);
                                  if (Number.isNaN(val)) setMemberCount('');
                                  else setMemberCount(Math.max(1, Math.min(RSVP_CONFIG.maxMembers, val)));
                                }}
                                className="vintage-input text-center font-semibold tabular-nums"
                                required
                              />
                              <button
                                type="button"
                                onClick={() => adjustMembers(1)}
                                disabled={memberCount >= RSVP_CONFIG.maxMembers}
                                aria-label="Increase member count"
                                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#5c1a2e]/25 bg-[#faf3eb] text-[#4a1723] transition hover:border-[#5c1a2e]/60 disabled:opacity-40 touch-manipulation"
                              >
                                <Plus size={16} />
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
                              className="mb-1.5 block font-serif text-xs font-semibold uppercase tracking-[0.22em] text-[#6b3a3e]"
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
                              className="vintage-input"
                              required
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="rsvp-decline-msg"
                              className="mb-1.5 block font-serif text-xs font-semibold uppercase tracking-[0.22em] text-[#6b3a3e]"
                            >
                              Reason / Message (Optional)
                            </label>
                            <textarea
                              id="rsvp-decline-msg"
                              rows={3}
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              placeholder="Share a warm note or reason if you wish..."
                              maxLength={600}
                              className="vintage-input resize-none"
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {error && (
                      <p role="alert" className="text-center font-serif text-sm font-medium text-[#8a1c32]">
                        {error}
                      </p>
                    )}

                    <div className="pt-2 text-center">
                      <LuxuryButton type="submit" disabled={submitting || attending === null} className="w-full sm:w-auto">
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                            Sending...
                          </>
                        ) : isEditing ? (
                          'Update Response'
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
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#b8904d]/50 bg-[#f1dfd6] text-[#5c1a2e]">
                      <Check className="h-5 w-5" strokeWidth={2} aria-hidden />
                    </span>

                    <h3 className="font-serif text-2xl font-semibold text-[#4a1723]">
                      {savedRecord.attending
                        ? `Thank you, ${savedRecord.fullName}!`
                        : `We'll miss you, ${savedRecord.fullName}`}
                    </h3>

                    <p className="font-serif text-[15px] leading-relaxed text-[#6b3a3e]">
                      {savedRecord.attending
                        ? `Your response for ${savedRecord.memberCount} ${
                            savedRecord.memberCount === 1 ? 'guest' : 'guests'
                          } has been ${savedRecord.persisted ? 'saved' : 'prepared for preview'}.`
                        : `Your regrets have been ${savedRecord.persisted ? 'saved' : 'recorded for preview'}. Thank you for letting us know.`}
                    </p>

                    {!savedRecord.persisted && (
                      <p className="font-serif text-xs italic text-[#8a5b44]">
                        Note: Not stored permanently until Supabase credentials are connected.
                      </p>
                    )}

                    <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
                      {savedRecord.attending && (
                        <LuxuryButton type="button" onClick={() => setTicketOpen(true)}>
                          <Ticket className="h-4 w-4" strokeWidth={1.7} aria-hidden />
                          View {savedRecord.memberCount}{' '}
                          {savedRecord.memberCount === 1 ? 'Ticket' : 'Tickets'}
                        </LuxuryButton>
                      )}
                      <LuxuryButton type="button" variant="outline" onClick={handleEdit}>
                        <Edit3 className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden />
                        Edit Response
                      </LuxuryButton>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      <TicketModal
        open={ticketOpen}
        onClose={() => setTicketOpen(false)}
        guestName={savedRecord?.fullName || fullName}
        memberCount={savedRecord?.memberCount || memberCount}
        isPreview={savedRecord ? !savedRecord.persisted : !isSupabaseConfigured}
      />
    </section>
  );
}
