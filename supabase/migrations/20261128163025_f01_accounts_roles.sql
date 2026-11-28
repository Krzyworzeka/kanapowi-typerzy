-- F01: konto publiczne zawiera tylko nick i rolę; e-mail pozostaje w Auth.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nick text not null,
  nick_key text generated always as (lower(nick)) stored,
  role text not null check (role in ('administrator', 'obstawiacz')),
  created_at timestamptz not null default now(),
  constraint profiles_nick_format check (
    nick = btrim(nick)
    and char_length(nick) between 3 and 32
    and nick !~ '[[:cntrl:]]'
  )
);

create unique index profiles_nick_key_unique on public.profiles (nick_key);

alter table public.profiles enable row level security;
revoke all on public.profiles from public, anon, authenticated;
grant select (id, nick, role) on public.profiles to authenticated;
grant select on public.profiles to service_role;

create policy profiles_select_own on public.profiles
  for select to authenticated
  using (id = (select auth.uid()));

-- Licznik jest monotoniczny: usunięcie konta nie otwiera ponownie miejsca admina.
create table app_private.admin_allocation (
  singleton boolean primary key default true check (singleton),
  issued_count bigint not null default 0 check (issued_count >= 0)
);

insert into app_private.admin_allocation (singleton, issued_count) values (true, 0);
revoke all on app_private.admin_allocation from public, anon, authenticated;

create function app_private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  requested_nick text;
  allocation_number bigint;
begin
  requested_nick := new.raw_user_meta_data ->> 'nick';
  if requested_nick is null
     or requested_nick <> pg_catalog.btrim(requested_nick)
     or pg_catalog.char_length(requested_nick) not between 3 and 32
     or requested_nick ~ '[[:cntrl:]]' then
    raise exception 'Nieprawidłowy nick' using errcode = '22023';
  end if;

  update app_private.admin_allocation
     set issued_count = issued_count + 1
   where singleton = true
   returning issued_count into allocation_number;

  if allocation_number is null then
    raise exception 'Brak licznika ról' using errcode = '55000';
  end if;

  insert into public.profiles (id, nick, role)
  values (
    new.id,
    requested_nick,
    case when allocation_number <= 3 then 'administrator' else 'obstawiacz' end
  );

  return new;
end;
$function$;

revoke execute on function app_private.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function app_private.handle_new_user();
