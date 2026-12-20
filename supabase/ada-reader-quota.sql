-- Reader requests only. Use separate buckets in the existing private store.
-- The unique key serializes concurrent reservations for the same account.
create function public.reserve_ada_reader_request(reader uuid)
returns integer language plpgsql security invoker set search_path = '' as $$
declare
  today date := (now() at time zone 'UTC')::date;
  used integer;
begin
  if reader is null then return -1; end if;
  delete from ada_private.usage where day_key < today and bucket like 'reader:%';
  insert into ada_private.usage as u (bucket,day_key,daily,minute_key,burst)
  values ('reader:' || reader::text,today,1,0,1)
  on conflict (bucket) do update set daily = u.daily + 1
    where u.day_key = today and u.daily < 5
  returning daily into used;
  return coalesce(5 - used, -1);
end
$$;
revoke all on function public.reserve_ada_reader_request(uuid) from public, anon, authenticated;
grant execute on function public.reserve_ada_reader_request(uuid) to service_role;
