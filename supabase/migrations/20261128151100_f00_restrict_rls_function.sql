-- F00: funkcja wyzwalacza RLS nie jest publicznym punktem wywołania.
-- W świeżej lokalnej bazie ta istniejąca w projekcie testowym funkcja może nie występować.
do $migration$
begin
  if to_regprocedure('public.rls_auto_enable()') is not null then
    execute 'revoke execute on function public.rls_auto_enable() from public, anon, authenticated';
  end if;
end
$migration$;
