-- F00: schemat dostępny wyłącznie dla zaufanych funkcji i migracji.
create schema if not exists app_private;

revoke all on schema app_private from public, anon, authenticated;
revoke create on schema public from public, anon, authenticated;

comment on schema app_private is 'Wewnętrzne obiekty aplikacji, poza Supabase Data API';
