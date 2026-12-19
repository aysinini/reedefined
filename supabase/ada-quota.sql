-- Aggregate counters only. No draft, photo, conversation or preference storage.
create schema if not exists ada_private;
revoke all on schema ada_private from public, anon, authenticated;
grant usage on schema ada_private to service_role;
create table ada_private.usage (
  bucket text primary key,
  day_key date not null,
  daily integer not null,
  minute_key bigint not null,
  burst integer not null
);
alter table ada_private.usage enable row level security;
revoke all on ada_private.usage from public, anon, authenticated;
grant select, insert, update, delete on ada_private.usage to service_role;

-- Serialize the very short reservation, including the shared daily ceiling.
-- Only this RPC is exposed, and only the Edge Function may make reservations.
create function public.reserve_ada_request(writer uuid)
returns text language plpgsql security invoker set search_path = '' as $$
declare
  today date := (now() at time zone 'UTC')::date;
  minute_now bigint := floor(extract(epoch from now()) / 60);
  personal ada_private.usage%rowtype;
begin
  if writer is null then return 'invalid'; end if;
  perform pg_catalog.pg_advisory_xact_lock(143902756, 14);
  delete from ada_private.usage where day_key < today;
  select * into personal from ada_private.usage where bucket = writer::text;
  if personal.daily >= 12 then return 'daily'; end if;
  if personal.minute_key = minute_now and personal.burst >= 3 then return 'burst'; end if;
  if exists (select 1 from ada_private.usage where bucket = 'total' and daily >= 150)
    then return 'capacity'; end if;
  insert into ada_private.usage as u (bucket, day_key, daily, minute_key, burst)
  values ('total',today,1,minute_now,1), (writer::text,today,1,minute_now,1)
  on conflict (bucket) do update set daily = u.daily + 1,
    burst = case when u.minute_key = minute_now then u.burst + 1 else 1 end,
    minute_key = minute_now;
  return 'ok';
end
$$;
revoke all on function public.reserve_ada_request(uuid) from public, anon, authenticated;
grant execute on function public.reserve_ada_request(uuid) to service_role;
