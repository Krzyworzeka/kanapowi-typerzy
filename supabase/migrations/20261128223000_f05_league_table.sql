-- F05: ranking obliczany na zadanie, bez udostepniania typow innych kont.
create function app_private.league_table()
returns table(place bigint, nick text, total_points bigint)
language plpgsql stable security definer set search_path = ''
as $function$
begin
  if auth.uid() is null then
    raise exception 'Brak sesji' using errcode = '42501';
  end if;

  return query
    with totals as (
      select p.id, p.nick,
        coalesce(pg_catalog.sum(pr.points), 0)::bigint as total_points
      from public.profiles p
      left join public.predictions pr
        on pr.account_id = p.id and pr.points is not null
      where p.role = 'obstawiacz'
      group by p.id, p.nick
    )
    select pg_catalog.rank() over (order by t.total_points desc) as place,
      t.nick, t.total_points
    from totals t
    where exists (select 1 from public.predictions settled where settled.points is not null)
    order by t.total_points desc, t.nick collate "C";
end;
$function$;
revoke execute on function app_private.league_table() from public, anon, authenticated;
grant usage on schema app_private to authenticated;
grant execute on function app_private.league_table() to authenticated;

create function public.league_table()
returns table(place bigint, nick text, total_points bigint)
language sql stable security invoker set search_path = ''
as $function$
  select place, nick, total_points from app_private.league_table();
$function$;
revoke execute on function public.league_table() from public, anon;
grant execute on function public.league_table() to authenticated;
