-- EVOLFIT 002: perfil, revisión semanal, conversación con el entrenador y aviso semanal
-- Ejecútalo una vez en Supabase: SQL Editor → New query → pegar → Run.

create table if not exists public.profiles (
  persona text primary key check (persona in ('yolanda','helena')),
  data jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

create table if not exists public.weekly_reviews (
  persona text not null check (persona in ('yolanda','helena')),
  week_start date not null,
  status text not null default 'pendiente' check (status in ('pendiente','propuesta','validada')),
  answers jsonb not null default '{}',
  proposal jsonb,
  updated_at timestamptz not null default now(),
  primary key (persona, week_start)
);

create table if not exists public.coach_messages (
  id bigint generated always as identity primary key,
  persona text not null check (persona in ('yolanda','helena')),
  role text not null check (role in ('user','assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.weekly_reviews enable row level security;
alter table public.coach_messages enable row level security;

drop policy if exists profiles_all on public.profiles;
create policy profiles_all on public.profiles for all to authenticated using (public.is_member()) with check (public.is_member());
drop policy if exists reviews_all on public.weekly_reviews;
create policy reviews_all on public.weekly_reviews for all to authenticated using (public.is_member()) with check (public.is_member());
drop policy if exists coach_all on public.coach_messages;
create policy coach_all on public.coach_messages for all to authenticated using (public.is_member()) with check (public.is_member());

-- Aviso semanal (cron): cada domingo a las 20:00 (hora de Madrid en invierno = 19:00 UTC)
-- crea la revisión de la semana que termina para cada persona, en estado "pendiente".
-- No cambia ningún entreno: la propuesta solo se aplica cuando la validáis en la app.
create extension if not exists pg_cron;
select cron.unschedule('evolfit-revision-semanal') where exists (select 1 from cron.job where jobname = 'evolfit-revision-semanal');
select cron.schedule('evolfit-revision-semanal', '0 19 * * 0', $$
  insert into public.weekly_reviews (persona, week_start, status)
  select p, (date_trunc('week', now() at time zone 'Europe/Madrid'))::date, 'pendiente'
  from unnest(array['yolanda','helena']) as p
  on conflict (persona, week_start) do nothing;
$$);
