-- Run this SQL in your Supabase Dashboard → SQL Editor.
-- Enables public read access on /rsvp-info WITHOUT disabling RLS.
-- Includes `decline_reason` per explicit request.

alter table public.rsvps enable row level security;

revoke select on table public.rsvps from anon;

grant select (guest_name, attending, member_count, decline_reason, created_at)
  on table public.rsvps
  to anon;

drop policy if exists "Allow public read of non-sensitive RSVP fields" on public.rsvps;
drop policy if exists "Allow public read of RSVP fields" on public.rsvps;
create policy "Allow public read of RSVP fields"
  on public.rsvps
  for select
  to anon
  using (true);
