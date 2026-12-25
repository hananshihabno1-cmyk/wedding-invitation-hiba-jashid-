-- Hiba & Jashid Wedding Invitation — Supabase Schema
-- Run this SQL inside the Supabase SQL Editor before enabling RSVP / Wishes persistence.

create extension if not exists "pgcrypto";

-- 1. RSVP Responses
create table if not exists public.rsvp_responses (
  id uuid primary key default gen_random_uuid(),
  edit_token uuid not null default gen_random_uuid(),
  guest_name text not null check (char_length(trim(guest_name)) between 1 and 120),
  attending boolean not null,
  member_count integer not null default 0 check (member_count >= 0 and member_count <= 20),
  message text check (message is null or char_length(message) <= 600),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.rsvp_responses enable row level security;

-- Guests may submit new RSVPs anonymously.
create policy "Allow public RSVP insert"
  on public.rsvp_responses
  for insert
  to anon, authenticated
  with check (true);

-- Private RSVP submission RPC: inserts row without exposing guest list via public SELECT.
create or replace function public.submit_rsvp_response(
  p_guest_name text,
  p_attending boolean,
  p_member_count integer,
  p_message text default null
)
returns table (id uuid, edit_token uuid)
language plpgsql
security definer
set search_path = public
as $$
begin
  return query
  insert into public.rsvp_responses (guest_name, attending, member_count, message)
  values (
    trim(p_guest_name),
    p_attending,
    case when p_attending then greatest(1, least(20, p_member_count)) else 0 end,
    nullif(trim(coalesce(p_message, '')), '')
  )
  returning rsvp_responses.id, rsvp_responses.edit_token;
end;
$$;

grant execute on function public.submit_rsvp_response(text, boolean, integer, text)
  to anon, authenticated;

-- Owner-scoped update via RPC using the returned edit_token (keeps guest list private).
create or replace function public.update_rsvp_response(
  p_id uuid,
  p_edit_token uuid,
  p_guest_name text,
  p_attending boolean,
  p_member_count integer,
  p_message text default null
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.rsvp_responses
  set
    guest_name = trim(p_guest_name),
    attending = p_attending,
    member_count = case when p_attending then greatest(1, least(20, p_member_count)) else 0 end,
    message = nullif(trim(coalesce(p_message, '')), ''),
    updated_at = now()
  where id = p_id
    and edit_token = p_edit_token;

  return found;
end;
$$;

grant execute on function public.update_rsvp_response(uuid, uuid, text, boolean, integer, text)
  to anon, authenticated;

-- 2. Wishes Wall
create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null check (char_length(trim(guest_name)) between 1 and 80),
  message text not null check (char_length(trim(message)) between 1 and 500),
  likes_count integer not null default 0 check (likes_count >= 0),
  created_at timestamptz not null default now()
);

alter table public.wishes enable row level security;

create policy "Allow public wishes read"
  on public.wishes
  for select
  to anon, authenticated
  using (true);

create policy "Allow public wishes insert"
  on public.wishes
  for insert
  to anon, authenticated
  with check (true);

-- Atomic like counter increment via SECURITY DEFINER RPC (prevents arbitrary row edits).
create or replace function public.increment_wish_like(p_wish_id uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  new_count integer;
begin
  update public.wishes
  set likes_count = likes_count + 1
  where id = p_wish_id
  returning likes_count into new_count;

  return new_count;
end;
$$;

grant execute on function public.increment_wish_like(uuid) to anon, authenticated;
