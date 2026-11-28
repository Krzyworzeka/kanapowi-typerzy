-- F03: klient czyta i zapisuje tylko własny typ. Punkty pozostają serwerowe.
grant select (id, account_id, match_id, home_goals, away_goals, points, created_at, updated_at)
  on public.predictions to authenticated;
grant insert (account_id, match_id, home_goals, away_goals)
  on public.predictions to authenticated;
grant update (account_id, match_id, home_goals, away_goals)
  on public.predictions to authenticated;

create policy predictions_read_own on public.predictions
  for select to authenticated
  using (account_id = (select auth.uid()));
create policy predictions_insert_own on public.predictions
  for insert to authenticated
  with check (account_id = (select auth.uid()));
create policy predictions_update_own on public.predictions
  for update to authenticated
  using (account_id = (select auth.uid()))
  with check (account_id = (select auth.uid()));

create function app_private.guard_prediction_write()
returns trigger language plpgsql security definer set search_path = ''
as $function$
declare
  owner_id uuid;
  match_start timestamptz;
begin
  owner_id := auth.uid();
  if owner_id is null then
    raise exception 'Brak sesji' using errcode = '42501';
  end if;

  if tg_op = 'INSERT' then
    new.account_id := owner_id;
  elsif old.account_id <> owner_id
     or new.id <> old.id
     or new.account_id <> old.account_id
     or new.match_id <> old.match_id
     or new.points is distinct from old.points then
    raise exception 'Nie można zmienić właściciela ani meczu typu' using errcode = '42501';
  end if;

  -- Korekta meczu również blokuje jego wiersz. Sprawdzenie czasu następuje
  -- dopiero po uzyskaniu blokady, według zegara bazy.
  select m.starts_at into match_start
    from public.matches m where m.id = new.match_id for update;
  if match_start is null or match_start <= pg_catalog.clock_timestamp() then
    raise exception 'Typowanie zamknięte' using errcode = '22023';
  end if;

  if tg_op = 'UPDATE' then
    new.updated_at := pg_catalog.clock_timestamp();
  end if;
  return new;
end;
$function$;
revoke execute on function app_private.guard_prediction_write()
  from public, anon, authenticated;
create trigger guard_prediction_write
  before insert or update of account_id, match_id, home_goals, away_goals
  on public.predictions
  for each row execute function app_private.guard_prediction_write();
