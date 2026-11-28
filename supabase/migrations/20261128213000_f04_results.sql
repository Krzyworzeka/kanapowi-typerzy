-- F04: wynik koncowy i punkty rozliczane w tej samej transakcji.
alter table public.matches
  add column result_home integer,
  add column result_away integer,
  add constraint matches_final_score_valid check (
    (result_home is null and result_away is null)
    or (result_home is not null and result_away is not null
      and result_home >= 0 and result_away >= 0)
  );

grant update (result_home, result_away) on public.matches to authenticated;

create function app_private.validate_final_score()
returns trigger language plpgsql security definer set search_path = ''
as $function$
begin
  if new.result_home is null or new.result_away is null
     or new.result_home < 0 or new.result_away < 0
     or new.starts_at > pg_catalog.clock_timestamp() then
    raise exception 'Nieprawidlowy wynik koncowy' using errcode = '22023';
  end if;
  return new;
end;
$function$;
revoke execute on function app_private.validate_final_score()
  from public, anon, authenticated;
create trigger validate_final_score
  before update of result_home, result_away on public.matches
  for each row execute function app_private.validate_final_score();

create function app_private.score_final_result()
returns trigger language plpgsql security definer set search_path = ''
as $function$
begin
  update public.predictions p
    set points = case
      when p.home_goals = new.result_home and p.away_goals = new.result_away then 5
      when p.home_goals = p.away_goals and new.result_home = new.result_away then 3
      when (p.home_goals > p.away_goals and new.result_home > new.result_away)
        or (p.home_goals < p.away_goals and new.result_home < new.result_away) then 2
      else 0
    end
    where p.match_id = new.id;
  return null;
end;
$function$;
revoke execute on function app_private.score_final_result()
  from public, anon, authenticated;
create trigger score_final_result
  after update of result_home, result_away on public.matches
  for each row execute function app_private.score_final_result();

create view public.match_public with (security_invoker = true) as
  select id, championship_id, home_team_id, away_team_id, starts_at,
    result_home, result_away,
    case
      when result_home is not null then 'zakończony'
      when starts_at <= pg_catalog.clock_timestamp() then 'w toku'
      else 'nadchodzący'
    end as status
  from public.matches;
revoke all on public.match_public from public, anon;
grant select on public.match_public to authenticated;
