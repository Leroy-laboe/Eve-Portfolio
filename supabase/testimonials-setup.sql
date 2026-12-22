-- À exécuter une fois dans Supabase : SQL Editor → New query → Run.
-- Crée la table des témoignages + RLS : lecture publique, insertion anonyme (comme pour « flowers »).

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  role text not null check (char_length(trim(role)) between 1 and 80),
  quote text not null check (char_length(trim(quote)) between 20 and 160),
  avatar_url text,
  created_at timestamptz not null default now()
);

comment on table public.testimonials is 'Témoignages portfolio (formulaire visiteurs).';

alter table public.testimonials enable row level security;

create policy "Anyone can read testimonials"
  on public.testimonials
  for select
  to anon, authenticated
  using (true);

create policy "Anyone can insert testimonials"
  on public.testimonials
  for insert
  to anon, authenticated
  with check (true);

-- Index utile pour afficher les plus récents en premier
create index if not exists testimonials_created_at_desc on public.testimonials (created_at desc);
