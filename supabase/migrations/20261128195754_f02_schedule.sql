-- F02: jedna edycja piłkarska i terminarz czytelny dla zalogowanych.
create table public.championships (
  id uuid primary key default gen_random_uuid(),
  singleton boolean not null default true unique check (singleton),
  name text not null check (
    name = btrim(name) and char_length(name) between 1 and 100
    and name !~ '[[:cntrl:]]'
  ),
  edition_year integer not null check (edition_year > 0),
  discipline text not null default 'piłka nożna' check (discipline = 'piłka nożna'),
  starts_on date not null,
  ends_on date not null,
  created_at timestamptz not null default now(),
  constraint championship_dates check (starts_on <= ends_on)
);

create table public.teams (
  id uuid primary key default gen_random_uuid(),
  championship_id uuid not null references public.championships(id) on delete restrict,
  name text not null check (
    name = btrim(name) and char_length(name) between 1 and 80
    and name !~ '[[:cntrl:]]'
  ),
  created_at timestamptz not null default now(),
  unique (championship_id, id)
);
create unique index teams_name_unique on public.teams (championship_id, lower(name));

create table public.matches (
  id uuid primary key default gen_random_uuid(),
  championship_id uuid not null references public.championships(id) on delete restrict,
  home_team_id uuid not null,
  away_team_id uuid not null,
  starts_at timestamptz not null,
  created_at timestamptz not null default now(),
  constraint different_teams check (home_team_id <> away_team_id),
  constraint home_team_in_championship foreign key (championship_id, home_team_id)
    references public.teams(championship_id, id) on delete restrict,
  constraint away_team_in_championship foreign key (championship_id, away_team_id)
    references public.teams(championship_id, id) on delete restrict
);
create index matches_championship_start_idx on public.matches (championship_id, starts_at);

-- F03 doda polityki zapisu typów. W F02 tabela jest niedostępna klientom,
-- ale umożliwia sprawdzenie atomowego czyszczenia przy korekcie meczu.
create table public.predictions (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references auth.users(id) on delete cascade,
  match_id uuid not null references public.matches(id) on delete restrict,
  home_goals integer not null check (home_goals >= 0),
  away_goals integer not null check (away_goals >= 0),
  points integer check (points between 0 and 5),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (account_id, match_id)
);
create index predictions_match_idx on public.predictions (match_id);

alter table public.championships enable row level security;
alter table public.teams enable row level security;
alter table public.matches enable row level security;
alter table public.predictions enable row level security;
revoke all on public.championships, public.teams, public.matches, public.predictions
  from public, anon, authenticated;
grant select on public.championships, public.teams, public.matches to authenticated;
grant select on public.championships, public.teams, public.matches, public.predictions
  to service_role;
grant insert, update, delete on public.predictions to service_role;
grant insert (name, edition_year, discipline, starts_on, ends_on)
  on public.championships to authenticated;
grant insert (championship_id, name) on public.teams to authenticated;
grant insert (championship_id, home_team_id, away_team_id, starts_at)
  on public.matches to authenticated;
grant update (home_team_id, away_team_id, starts_at)
  on public.matches to authenticated;

create policy championships_read on public.championships
  for select to authenticated using (true);
create policy championships_admin_insert on public.championships
  for insert to authenticated with check (
    exists (select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'administrator')
  );
create policy teams_read on public.teams
  for select to authenticated using (true);
create policy teams_admin_insert on public.teams
  for insert to authenticated with check (
    exists (select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'administrator')
  );
create policy matches_read on public.matches
  for select to authenticated using (true);
create policy matches_admin_insert on public.matches
  for insert to authenticated with check (
    exists (select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'administrator')
  );
create policy matches_admin_update on public.matches
  for update to authenticated
  using (exists (select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'administrator'))
  with check (exists (select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'administrator'));

create function app_private.validate_match_schedule()
returns trigger language plpgsql security definer set search_path = ''
as $function$
declare
  period_start date;
  period_end date;
  schedule_changed boolean;
begin
  schedule_changed := tg_op = 'INSERT';
  if tg_op = 'UPDATE' then
    schedule_changed := (old.home_team_id, old.away_team_id, old.starts_at)
      is distinct from (new.home_team_id, new.away_team_id, new.starts_at);
    if schedule_changed and old.starts_at <= pg_catalog.clock_timestamp() then
      raise exception 'Rozpoczętego meczu nie można poprawić' using errcode = '22023';
    end if;
  end if;

  if schedule_changed then
    select c.starts_on, c.ends_on into period_start, period_end
      from public.championships c where c.id = new.championship_id;
    if period_start is null
       or (new.starts_at at time zone 'Europe/Warsaw')::date
         not between period_start and period_end
       or new.starts_at <= pg_catalog.clock_timestamp() then
      raise exception 'Czas meczu poza dozwolonym okresem' using errcode = '22023';
    end if;
    if tg_op = 'UPDATE' then
      delete from public.predictions where match_id = old.id;
    end if;
  end if;
  return new;
end;
$function$;
revoke execute on function app_private.validate_match_schedule()
  from public, anon, authenticated;
create trigger validate_match_schedule
  before insert or update on public.matches
  for each row execute function app_private.validate_match_schedule();
