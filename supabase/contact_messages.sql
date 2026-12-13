-- Run once in the Supabase SQL editor.
create table if not exists public.contact_messages (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name)    between 1 and 120),
  email       text not null check (char_length(email)   between 3 and 200),
  subject     text not null check (char_length(subject) between 1 and 160),
  message     text not null check (char_length(message) between 10 and 4000)
);

alter table public.contact_messages enable row level security;

-- Visitors (anon key) may INSERT only. Nobody can read through the public API;
-- read messages from the Supabase dashboard.
drop policy if exists "anyone can send a message" on public.contact_messages;
create policy "anyone can send a message"
  on public.contact_messages for insert
  to anon
  with check (true);
