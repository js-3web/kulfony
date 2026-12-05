-- =====================================================================
-- KULFONY – baza danych (Supabase / PostgreSQL) – etap 2
-- Zasada: wszystko, od czego zależą PRAWDZIWE nagrody (punkty, 80%,
-- minuty telefonu), pilnuje serwer. Przeglądarka dziecka nie ma prawa
-- sama potwierdzić punktu – nawet po wciśnięciu F12.
-- =====================================================================

-- 1. PROFILE: kto jest kim. Konta zakłada tata w panelu Supabase
--    (rejestracja publiczna WYŁĄCZONA). Rola 'admin' = rodzic.
create table public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  name       text not null,                       -- FRANEK, TYMEK, TATA JAREK, MAMA ANIA
  role       text not null default 'gracz' check (role in ('gracz','admin')),
  created_at timestamptz not null default now()
);

-- Funkcja pomocnicza: „czy zalogowany użytkownik jest rodzicem?”
-- security definer = funkcja sprawdza tabelę z uprawnieniami właściciela,
-- więc dziecko nie może jej „oszukać”.
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- 2. OBOWIĄZKI: lista ustalana przez rodzica. days = dni tygodnia (1=pon … 7=niedz).
create table public.chores (
  id      serial primary key,
  name    text not null,
  points  int  not null default 10 check (points between 1 and 100),
  days    int[] not null default '{1,2,3,4,5,6,7}',
  bonus   text not null default 'kula',             -- mały bonus w grze po potwierdzeniu
  active  boolean not null default true
);
insert into public.chores (name, points) values
  ('Granie na instrumencie (10 min)', 10),
  ('Ćwiczenia od fizjoterapeuty', 10),
  ('Spakowanie plecaka', 10),
  ('Odrobienie lekcji', 10);

-- 3. ZGŁOSZENIA OBOWIĄZKÓW: dziecko zgłasza („zrobione”), rodzic potwierdza.
--    Dopóki status = 'zgloszone', punkty w grze są wyszarzone.
create table public.chore_logs (
  id           bigserial primary key,
  player       uuid not null references public.profiles(id) on delete cascade,
  chore_id     int  not null references public.chores(id),
  day          date not null default (now() at time zone 'Europe/Warsaw')::date,
  status       text not null default 'zgloszone' check (status in ('zgloszone','potwierdzone','odrzucone')),
  bonus_taken  boolean not null default false,      -- czy mały bonus został już odebrany w grze
  created_at   timestamptz not null default now(),
  decided_at   timestamptz,
  decided_by   uuid references public.profiles(id),
  unique (player, chore_id, day)                    -- jeden obowiązek raz dziennie
);

-- 4. ZAPIS GRY w chmurze (stan gry jako JSON).
create table public.saves (
  player     uuid primary key references public.profiles(id) on delete cascade,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

-- 5. CZAT OGÓLNY
create table public.chat (
  id         bigserial primary key,
  author     uuid not null references public.profiles(id) on delete cascade,
  text       text not null check (char_length(text) between 1 and 200),
  created_at timestamptz not null default now()
);

-- 6. PREZENTY I ZDARZENIA OD RODZICA (przedmiot, Kulfon, dodatkowa walka)
create table public.gifts (
  id          bigserial primary key,
  target      uuid not null references public.profiles(id) on delete cascade,
  kind        text not null check (kind in ('przedmiot','kulfon','walka','wiadomosc')),
  payload     jsonb not null default '{}',
  created_by  uuid not null references public.profiles(id),
  created_at  timestamptz not null default now(),
  claimed_at  timestamptz
);

-- 7. TYGODNIOWE PODSUMOWANIE (liczone przez serwer, nie przez przeglądarkę)
create or replace view public.week_summary with (security_invoker = true) as
select p.id as player, p.name,
       date_trunc('week', (now() at time zone 'Europe/Warsaw'))::date as week_start,
       coalesce(sum(c.points) filter (where l.status = 'potwierdzone'), 0) as points_ok,
       (select coalesce(sum(c2.points * cardinality(c2.days)), 0) from public.chores c2 where c2.active) as points_max
from public.profiles p
left join public.chore_logs l on l.player = p.id
      and l.day >= date_trunc('week', (now() at time zone 'Europe/Warsaw'))::date
left join public.chores c on c.id = l.chore_id
where p.role = 'gracz'
group by p.id, p.name;

-- =====================================================================
-- ZABEZPIECZENIA (Row Level Security): reguły „kto co może” na serwerze
-- =====================================================================
alter table public.profiles   enable row level security;
alter table public.chores     enable row level security;
alter table public.chore_logs enable row level security;
alter table public.saves      enable row level security;
alter table public.chat       enable row level security;
alter table public.gifts      enable row level security;

-- profile: wszyscy zalogowani widzą imiona; zmienia tylko rodzic
create policy profiles_read  on public.profiles for select to authenticated using (true);
create policy profiles_admin on public.profiles for all    to authenticated using (public.is_admin()) with check (public.is_admin());

-- obowiązki: czytają wszyscy, zmienia rodzic
create policy chores_read  on public.chores for select to authenticated using (true);
create policy chores_admin on public.chores for all    to authenticated using (public.is_admin()) with check (public.is_admin());

-- zgłoszenia: dziecko widzi swoje, rodzic wszystkie
create policy logs_read on public.chore_logs for select to authenticated
  using (player = auth.uid() or public.is_admin());
-- dziecko może TYLKO zgłosić „dzisiaj, dla siebie, status zgłoszone”
create policy logs_insert on public.chore_logs for insert to authenticated
  with check (player = auth.uid() and status = 'zgloszone' and decided_by is null
              and day = (now() at time zone 'Europe/Warsaw')::date);
-- potwierdzać/odrzucać może tylko rodzic
create policy logs_admin on public.chore_logs for update to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy logs_admin_delete on public.chore_logs for delete to authenticated using (public.is_admin());

-- odbiór małego bonusu: osobna funkcja, bo dziecko nie może ruszać innych kolumn
create or replace function public.take_bonus(log_id bigint) returns text
language plpgsql security definer set search_path = public as $$
declare b text;
begin
  update chore_logs l set bonus_taken = true
   where l.id = log_id and l.player = auth.uid() and l.status = 'potwierdzone' and not l.bonus_taken
  returning (select c.bonus from chores c where c.id = l.chore_id) into b;
  return b;  -- null = nic do odebrania
end $$;

-- zapis gry: każdy swój, rodzic podgląda wszystkie
create policy saves_read  on public.saves for select to authenticated using (player = auth.uid() or public.is_admin());
create policy saves_write on public.saves for insert to authenticated with check (player = auth.uid());
create policy saves_upd   on public.saves for update to authenticated using (player = auth.uid()) with check (player = auth.uid());
create policy saves_admin on public.saves for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- czat: czytają wszyscy zalogowani, piszą we własnym imieniu
create policy chat_read  on public.chat for select to authenticated using (true);
create policy chat_write on public.chat for insert to authenticated with check (author = auth.uid());
create policy chat_admin on public.chat for delete to authenticated using (public.is_admin());

-- prezenty: tworzy rodzic, dziecko widzi swoje i może je odebrać
create policy gifts_read  on public.gifts for select to authenticated using (target = auth.uid() or public.is_admin());
create policy gifts_admin on public.gifts for all    to authenticated using (public.is_admin()) with check (public.is_admin());
create or replace function public.claim_gift(gift_id bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare g gifts;
begin
  update gifts set claimed_at = now() where id = gift_id and target = auth.uid() and claimed_at is null returning * into g;
  if g.id is null then return null; end if;
  return jsonb_build_object('kind', g.kind, 'payload', g.payload);
end $$;

-- powiadomienia na żywo (czat, potwierdzenia, prezenty)
alter publication supabase_realtime add table public.chat, public.chore_logs, public.gifts;

-- 8. Automatyczny profil: gdy tata doda konto w panelu (np. franek@kulfony.gra),
--    powstaje profil z imieniem z adresu (FRANEK) i rolą „gracz”.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name, role)
  values (new.id, upper(split_part(new.email, '@', 1)), 'gracz')
  on conflict (id) do nothing;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- 9. Funkcje nie dla niezalogowanych (zalecenie doradcy bezpieczeństwa Supabase)
revoke execute on function public.is_admin(), public.take_bonus(bigint), public.claim_gift(bigint), public.handle_new_user() from public, anon;
revoke execute on function public.handle_new_user() from authenticated;
grant execute on function public.is_admin(), public.take_bonus(bigint), public.claim_gift(bigint) to authenticated;

-- 10. LISTA DOZWOLONYCH KONT – rejestracja zamknięta na poziomie bazy.
--     Konto spoza listy zostaje odrzucone, nawet gdy ktoś znajdzie stronę gry.
--     Rola (gracz/admin) nadawana automatycznie z listy.
create table public.allowed_accounts (
  email text primary key,
  name  text not null,
  role  text not null check (role in ('gracz','admin'))
);
alter table public.allowed_accounts enable row level security;
create policy allowed_admin on public.allowed_accounts for all to authenticated using (public.is_admin()) with check (public.is_admin());
insert into public.allowed_accounts values
  ('franek@kulfony.gra', 'FRANEK', 'gracz'),
  ('tymek@kulfony.gra',  'TYMEK',  'gracz'),
  ('tata@kulfony.gra',   'TATA JAREK', 'admin');

create or replace function public.block_unknown_signup() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.allowed_accounts a where a.email = lower(new.email)) then
    raise exception 'Rejestracja w grze Kulfony jest zamknięta';
  end if;
  return new;
end $$;
create trigger before_auth_user_insert before insert on auth.users
  for each row execute function public.block_unknown_signup();

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare a public.allowed_accounts;
begin
  select * into a from public.allowed_accounts where email = lower(new.email);
  insert into public.profiles (id, name, role)
  values (new.id, coalesce(a.name, upper(split_part(new.email, '@', 1))), coalesce(a.role, 'gracz'))
  on conflict (id) do nothing;
  return new;
end $$;
revoke execute on function public.block_unknown_signup(), public.handle_new_user() from public, anon, authenticated;

-- 11. DUŻA NAGRODA TYGODNIOWA (≥80%) – raz na tydzień, liczona przez serwer
create table public.weekly_rewards (
  player uuid not null references public.profiles(id) on delete cascade,
  week_start date not null, percent int not null,
  claimed_at timestamptz not null default now(), phone_given boolean not null default false,
  primary key (player, week_start));
alter table public.weekly_rewards enable row level security;
create policy wr_read  on public.weekly_rewards for select to authenticated using (player = auth.uid() or public.is_admin());
create policy wr_admin on public.weekly_rewards for update to authenticated using (public.is_admin()) with check (public.is_admin());
-- funkcje week_percent(), claim_week_bonus(), my_week() – pełna treść w migracji „kulfony_nagroda_tygodniowa” w Supabase

-- 12. KOPIE ZAPASOWE ZAPISÓW (przed każdą większą aktualizacją gry)
create table public.save_backups (
  id bigserial primary key,
  player uuid not null references public.profiles(id) on delete cascade,
  data jsonb not null, reason text not null, created_at timestamptz not null default now());
alter table public.save_backups enable row level security;
create policy backups_admin on public.save_backups for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 13. GRA WSPÓLNA: prywatny kanał „kulfony:swiat” tylko dla kont gry
create policy kulfony_swiat_odbior on realtime.messages for select to authenticated
  using ((select realtime.topic()) = 'kulfony:swiat' and realtime.messages.extension in ('broadcast', 'presence')
         and exists (select 1 from public.profiles p where p.id = (select auth.uid())));
create policy kulfony_swiat_nadawanie on realtime.messages for insert to authenticated
  with check ((select realtime.topic()) = 'kulfony:swiat' and realtime.messages.extension in ('broadcast', 'presence')
              and exists (select 1 from public.profiles p where p.id = (select auth.uid())));
-- bracia: przedmioty 1–5 szt. (bez pieniędzy) i Kulfony, tylko drugiemu graczowi
create policy gifts_brat on public.gifts for insert to authenticated
  with check (created_by = (select auth.uid()) and target <> (select auth.uid())
    and exists (select 1 from public.profiles p where p.id = target and p.role = 'gracz')
    and exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role = 'gracz')
    and ((kind = 'przedmiot' and payload->>'id' in ('kula','mikstura','superkula','supermikstura') and (payload->>'n')::int between 1 and 5)
         or (kind = 'kulfon' and payload ? 'mon')));
create policy gifts_wyslane on public.gifts for select to authenticated using (created_by = (select auth.uid()));

-- 14. TRYB BOGA TATY (wersja 0.5)
alter table public.gifts drop constraint gifts_kind_check;
alter table public.gifts add constraint gifts_kind_check
  check (kind in ('przedmiot','kulfon','walka','wiadomosc','teleport','leczenie','dziki'));
create table public.world_events (
  key text primary key check (key in ('xp2','rzadkie')), until timestamptz not null, set_by uuid references public.profiles(id));
alter table public.world_events enable row level security;
create policy events_read  on public.world_events for select to authenticated using (true);
create policy events_admin on public.world_events for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------- błędy gry (wersja 0.8.1) ----------
-- Gra sama zapisuje tu błędy JavaScript (każdy raz na sesję), żeby dało się je zdiagnozować zdalnie.
-- Gracz może tylko DOPISAĆ swój błąd; czytać może tylko admin (tata).
create table if not exists public.client_errors (
  id bigserial primary key,
  player uuid not null default auth.uid() references auth.users(id) on delete cascade,
  msg text not null check (char_length(msg) <= 2000),
  ver text check (char_length(ver) <= 60),
  created_at timestamptz not null default now()
);
alter table public.client_errors enable row level security;
create policy client_errors_insert on public.client_errors for insert to authenticated with check (player = auth.uid());
create policy client_errors_admin on public.client_errors for select to authenticated using (public.is_admin());
create index if not exists client_errors_created on public.client_errors (created_at desc);
grant insert, select on public.client_errors to authenticated;
grant usage on sequence public.client_errors_id_seq to authenticated;

-- ---------- wersja 0.10: tata gra swoją postacią ----------
-- Bez zmian w bazie. Zapis taty to zwykły wiersz w public.saves z jego id
-- (reguły saves_write / saves_upd: player = auth.uid()). Walki 2 na 2 z trenerami
-- idą tym samym prywatnym kanałem „kulfony:swiat” co dotychczasowe walki drużynowe.
