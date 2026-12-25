import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Search,
  AlertCircle,
  Users,
  XCircle,
} from 'lucide-react';
import { COUPLE, WEDDING_DISPLAY } from '../utils/constants';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const PUBLIC_RSVP_COLUMNS = 'guest_name, attending, member_count, decline_reason, created_at';
const FALLBACK_RSVP_COLUMNS = 'guest_name, attending, member_count, created_at';

function formatSubmissionDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function getRowKey(row, index) {
  return `${row.created_at || 'no-date'}-${row.guest_name || 'guest'}-${index}`;
}

async function queryRsvps() {
  const res = await supabase
    .from('rsvps')
    .select(PUBLIC_RSVP_COLUMNS)
    .order('created_at', { ascending: false });

  if (!res.error) {
    return { data: res.data || [], error: null, reasonRestricted: false };
  }

  // If decline_reason is not yet granted to anon, fall back gracefully instead of blanking the page.
  const isPermissionError =
    res.error.code === '42501' || /permission denied/i.test(res.error.message || '');
  if (isPermissionError) {
    const fallback = await supabase
      .from('rsvps')
      .select(FALLBACK_RSVP_COLUMNS)
      .order('created_at', { ascending: false });

    if (!fallback.error) {
      return { data: fallback.data || [], error: null, reasonRestricted: true };
    }
    return { data: [], error: fallback.error, reasonRestricted: true };
  }

  return { data: [], error: res.error, reasonRestricted: false };
}

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'attending', label: 'Attending' },
  { key: 'not-attending', label: 'Not Attending' },
];

export default function RsvpInfo() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [reasonRestricted, setReasonRestricted] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  // Ensure opening lock is never stuck if visitor navigates straight to /rsvp-info
  useEffect(() => {
    document.body.classList.remove('opening-locked');
  }, []);

  const fetchResponses = useCallback(async (isManual = false) => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      setRefreshing(false);
      setError('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.');
      return;
    }

    if (isManual) setRefreshing(true);
    else setLoading(true);
    setError('');

    try {
      const { data, error: queryError, reasonRestricted: restricted } = await queryRsvps();
      setReasonRestricted(restricted);
      if (queryError) {
        setError(queryError.message || 'Unable to load RSVP responses.');
        setRows([]);
      } else {
        setRows(data);
      }
    } catch (err) {
      setError(err?.message || 'Unable to load RSVP responses.');
      setRows([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return undefined;
    let active = true;

    queryRsvps()
      .then(({ data, error: queryError, reasonRestricted: restricted }) => {
        if (!active) return;
        setReasonRestricted(restricted);
        if (queryError) {
          setError(queryError.message || 'Unable to load RSVP responses.');
          setRows([]);
        } else {
          setRows(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err?.message || 'Unable to load RSVP responses.');
        setRows([]);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const summary = useMemo(() => {
    let attendingCount = 0;
    let notAttendingCount = 0;
    let totalGuests = 0;

    for (const row of rows) {
      if (row.attending) {
        attendingCount += 1;
        totalGuests += Number(row.member_count) || 0;
      } else {
        notAttendingCount += 1;
      }
    }

    return {
      totalResponses: rows.length,
      attending: attendingCount,
      notAttending: notAttendingCount,
      expectedGuests: totalGuests,
    };
  }, [rows]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((row) => {
      if (filter === 'attending' && !row.attending) return false;
      if (filter === 'not-attending' && row.attending) return false;
      if (q && !(row.guest_name || '').toLowerCase().includes(q)) return false;
      return true;
    });
  }, [rows, filter, search]);

  return (
    <div className="royal-canvas min-h-[100dvh] w-full px-4 py-8 text-cream sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <header className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-serif text-[13px] font-medium uppercase tracking-[0.2em] text-gold-light transition hover:text-cream"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.7} aria-hidden />
              Back to Invitation
            </Link>
            <h1 className="mt-3 font-script text-[clamp(2.8rem,10vw,4rem)] leading-tight text-cream">
              RSVP Info
            </h1>
            <p className="mt-1 font-serif text-base text-champagne/88">
              {COUPLE.bride.first} &amp; {COUPLE.groom.first} &middot; {WEDDING_DISPLAY.dateFull}
            </p>
          </div>

          <button
            type="button"
            onClick={() => fetchResponses(true)}
            disabled={loading || refreshing || !isSupabaseConfigured}
            className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-gold-light/65 bg-burgundy px-6 font-serif text-[13px] font-semibold uppercase tracking-[0.2em] text-cream shadow-[0_6px_18px_rgba(13,8,9,0.45)] transition hover:border-champagne hover:bg-[#6f2239] disabled:opacity-55 touch-manipulation sm:w-auto"
          >
            <RefreshCw
              className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`}
              strokeWidth={1.7}
              aria-hidden
            />
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        </header>

        {/* Summary Cards */}
        <section aria-label="RSVP Summary" className="mb-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <div className="flex flex-col items-center justify-between rounded-2xl border border-gold-light/35 bg-surface-card/85 px-3 py-5 text-center shadow-[0_10px_28px_rgba(13,8,9,0.34)] sm:px-4">
            <p className="font-serif text-[11.5px] font-semibold uppercase leading-snug tracking-[0.18em] text-gold-light sm:text-[12px] sm:tracking-[0.2em]">
              Total Responses
            </p>
            <p className="mt-2.5 font-serif text-3xl font-semibold text-cream tabular-nums sm:text-4xl">
              {summary.totalResponses}
            </p>
          </div>

          <div className="flex flex-col items-center justify-between rounded-2xl border border-gold-light/35 bg-surface-card/85 px-3 py-5 text-center shadow-[0_10px_28px_rgba(13,8,9,0.34)] sm:px-4">
            <p className="font-serif text-[11.5px] font-semibold uppercase leading-snug tracking-[0.18em] text-gold-light sm:text-[12px] sm:tracking-[0.2em]">
              Attending
            </p>
            <p className="mt-2.5 font-serif text-3xl font-semibold text-cream tabular-nums sm:text-4xl">
              {summary.attending}
            </p>
          </div>

          <div className="flex flex-col items-center justify-between rounded-2xl border border-gold-light/35 bg-surface-card/85 px-3 py-5 text-center shadow-[0_10px_28px_rgba(13,8,9,0.34)] sm:px-4">
            <p className="font-serif text-[11.5px] font-semibold uppercase leading-snug tracking-[0.18em] text-gold-light sm:text-[12px] sm:tracking-[0.2em]">
              Not Attending
            </p>
            <p className="mt-2.5 font-serif text-3xl font-semibold text-cream tabular-nums sm:text-4xl">
              {summary.notAttending}
            </p>
          </div>

          <div className="flex flex-col items-center justify-between rounded-2xl border border-gold-light/45 bg-surface-burgundy/95 px-3 py-5 text-center shadow-[0_10px_28px_rgba(13,8,9,0.34)] sm:px-4">
            <p className="inline-flex flex-wrap items-center justify-center gap-1 font-serif text-[11.5px] font-semibold uppercase leading-snug tracking-[0.16em] text-gold-light sm:text-[12px] sm:tracking-[0.18em]">
              <Users className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} aria-hidden />
              <span>Expected Guests</span>
            </p>
            <p className="mt-2.5 font-serif text-3xl font-semibold text-cream tabular-nums sm:text-4xl">
              {summary.expectedGuests}
            </p>
          </div>
        </section>

        {/* Error banner */}
        {error && !loading && (
          <div
            role="alert"
            className="mb-8 flex items-start gap-3 rounded-2xl border border-gold-light/45 bg-surface-burgundy/80 px-5 py-4 text-left shadow-[0_8px_24px_rgba(13,8,9,0.3)]"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" aria-hidden />
            <div className="space-y-1 font-serif text-[15.5px] leading-relaxed text-champagne">
              <p className="font-semibold text-cream">Unable to load RSVP responses</p>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* Helpful notice until decline_reason SELECT privilege is granted in Supabase */}
        {reasonRestricted && !error && !loading && (
          <div
            role="status"
            className="mb-6 flex items-start gap-3 rounded-2xl border border-gold-light/40 bg-surface-burgundy/75 px-5 py-3.5 text-left font-serif text-[15px] leading-relaxed text-champagne"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden />
            <span>
              Not-attending reasons are hidden until you grant <code className="font-mono text-xs text-cream">SELECT (decline_reason)</code> to{' '}
              <code className="font-mono text-xs text-cream">anon</code> in Supabase (see{' '}
              <code className="font-mono text-xs text-cream">supabase/rsvp_info_public_select.sql</code>).
            </span>
          </div>
        )}

        {/* Search & Filter Controls + Table */}
        <section className="rounded-2xl border border-gold-light/35 bg-surface-card/80 p-4 shadow-[0_14px_38px_rgba(13,8,9,0.38)] sm:p-6">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gold-light/80"
                strokeWidth={1.7}
                aria-hidden
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by guest name..."
                aria-label="Search by guest name"
                className="vintage-input pl-10"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by attendance">
              {FILTERS.map((item) => {
                const active = filter === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFilter(item.key)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-full border px-4 py-2 font-serif text-[12px] font-semibold uppercase tracking-[0.18em] transition touch-manipulation sm:text-[13px] ${
                      active
                        ? 'border-gold-light bg-burgundy text-cream'
                        : 'border-gold-light/32 bg-surface-deep/60 text-champagne hover:border-gold-light/70 hover:text-cream'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-champagne">
              <Loader2 className="h-5 w-5 animate-spin text-gold-light" aria-hidden />
              <span className="font-serif text-lg italic">Loading responses...</span>
            </div>
          ) : filteredRows.length === 0 ? (
            <p className="py-10 text-center font-serif text-base italic text-champagne/82">
              {rows.length === 0
                ? 'No RSVP responses have been recorded yet.'
                : 'No guests match your current search or filter.'}
            </p>
          ) : (
            <>
              {/* Desktop / Tablet Compact Table */}
              <div className="hidden overflow-x-auto sm:block">
                <table className="w-full border-collapse text-left font-serif">
                  <thead>
                    <tr className="border-b border-gold-light/30 text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                      <th className="py-3 pr-4">Guest Name</th>
                      <th className="px-4 py-3">Attendance Status</th>
                      <th className="px-4 py-3 text-center">Number of Members</th>
                      <th className="px-4 py-3">Not Attending Reason</th>
                      <th className="py-3 pl-4 text-right">Submission Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold-light/15 text-[16.5px]">
                    {filteredRows.map((row, index) => (
                      <tr key={getRowKey(row, index)} className="hover:bg-surface-deep/35">
                        <td className="py-3.5 pr-4 font-semibold text-cream">{row.guest_name}</td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[12px] font-semibold uppercase tracking-[0.14em] ${
                              row.attending
                                ? 'border-gold-light/55 bg-burgundy/80 text-cream'
                                : 'border-champagne/25 bg-surface-deep/70 text-champagne/85'
                            }`}
                          >
                            {row.attending ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-gold-light" aria-hidden />
                            ) : (
                              <XCircle className="h-3.5 w-3.5 text-champagne/70" aria-hidden />
                            )}
                            {row.attending ? 'Attending' : 'Not Attending'}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-center text-cream tabular-nums">
                          {row.attending ? row.member_count : 0}
                        </td>
                        <td className="max-w-[240px] px-4 py-3.5 text-champagne/88">
                          {row.attending ? '—' : row.decline_reason || '—'}
                        </td>
                        <td className="whitespace-nowrap py-3.5 pl-4 text-right text-champagne/85 tabular-nums">
                          {formatSubmissionDate(row.created_at)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Compact Cards */}
              <ul className="space-y-3 sm:hidden">
                {filteredRows.map((row, index) => (
                  <li
                    key={getRowKey(row, index)}
                    className="rounded-xl border border-gold-light/28 bg-surface-deep/65 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-serif text-lg font-semibold text-cream">
                        {row.guest_name}
                      </p>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 font-serif text-[11.5px] font-semibold uppercase tracking-[0.14em] ${
                          row.attending
                            ? 'border-gold-light/55 bg-burgundy/80 text-cream'
                            : 'border-champagne/25 bg-surface-card text-champagne/85'
                        }`}
                      >
                        {row.attending ? 'Attending' : 'Not Attending'}
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between font-serif text-[15px] text-champagne/88">
                      <span>
                        Members:{' '}
                        <strong className="text-cream tabular-nums">
                          {row.attending ? row.member_count : 0}
                        </strong>
                      </span>
                      <span className="tabular-nums">{formatSubmissionDate(row.created_at)}</span>
                    </div>
                    {!row.attending && row.decline_reason && (
                      <p className="mt-2 border-t border-gold-light/18 pt-2 font-serif text-[14.5px] italic text-champagne/88">
                        <span className="not-italic font-semibold text-gold-light/90">Reason: </span>
                        {row.decline_reason}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
