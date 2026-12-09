-- EVOLFIT: tablas y seguridad
-- Ejecuta este archivo una vez en Supabase: SQL Editor → New query → pegar → Run.

-- 1. Personas autorizadas (solo estos correos pueden leer y escribir)
create table if not exists public.members (
  email text primary key,
  persona text not null check (persona in ('yolanda','helena'))
);

create or replace function public.is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.members where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

-- 2. Registro de cada ejercicio por día (series hechas y kilos)
create table if not exists public.day_logs (
  persona text not null check (persona in ('yolanda','helena')),
  day date not null,
  exercise text not null,
  data jsonb not null default '{"w":[],"x":[]}',
  updated_at timestamptz not null default now(),
  primary key (persona, day, exercise)
);

-- 3. Programación de cada mes (clases de tarde)
create table if not exists public.months (
  ym text primary key check (ym ~ '^\d{4}-\d{2}$'),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- 4. Entrenos recibidos del Apple Watch (vía Health Auto Export)
create table if not exists public.watch_workouts (
  id bigint generated always as identity primary key,
  persona text not null check (persona in ('yolanda','helena')),
  start_at timestamptz not null,
  end_at timestamptz,
  name text not null,
  duration_min numeric,
  distance_km numeric,
  kcal numeric,
  avg_hr numeric,
  max_hr numeric,
  raw jsonb,
  created_at timestamptz not null default now(),
  unique (persona, start_at, name)
);

alter table public.members enable row level security;
alter table public.day_logs enable row level security;
alter table public.months enable row level security;
alter table public.watch_workouts enable row level security;

-- Los miembros pueden ver la lista de miembros; nadie la cambia desde la app
drop policy if exists members_read on public.members;
create policy members_read on public.members for select to authenticated using (public.is_member());

drop policy if exists logs_all on public.day_logs;
create policy logs_all on public.day_logs for all to authenticated using (public.is_member()) with check (public.is_member());

drop policy if exists months_all on public.months;
create policy months_all on public.months for all to authenticated using (public.is_member()) with check (public.is_member());

-- El reloj escribe con la función watch-ingest (clave de servicio); la app solo lee
drop policy if exists watch_read on public.watch_workouts;
create policy watch_read on public.watch_workouts for select to authenticated using (public.is_member());

create index if not exists watch_workouts_persona_start on public.watch_workouts (persona, start_at desc);

-- 5. Da de alta los dos correos (cámbialos por los reales y ejecuta)
-- insert into public.members (email, persona) values
--   ('correo-de-yolanda@ejemplo.com', 'yolanda'),
--   ('correo-de-helena@ejemplo.com', 'helena');
