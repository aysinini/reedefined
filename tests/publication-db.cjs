// Generate a rollback-only PostgreSQL smoke test using only temporary objects.
// node tests/publication-db.cjs | psql -v ON_ERROR_STOP=1 ...
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const migration = readFileSync(join(__dirname, '../supabase/migrations/20261218064500_issue_publication.sql'),'utf8');
const fixture = migration.replaceAll('public.', 'pg_temp.')
  .replaceAll('auth.uid()', "current_setting('rd.test_user')::uuid")
  .replaceAll('statement_timestamp()', "current_setting('rd.test_time')::timestamptz");
if (/\bpublic\./.test(fixture)) throw new Error('Production schema in fixture');

console.log(`
begin;
set local lock_timeout = '2s';
set local statement_timeout = '12s';
set local rd.test_time = '2027-01-15 22:59:59+00';
set local rd.test_user = '11111111-1111-4111-8111-111111111111';
create temp table profiles (id uuid primary key, is_admin boolean, name text, avatar text, bio text);
insert into pg_temp.profiles values ('22222222-2222-4222-8222-222222222222',true);
create temp table contributions (
  id bigint primary key, user_id uuid default current_setting('rd.test_user')::uuid,
  issue text, status text default 'draft', moderation_passed boolean default false,
  submitted_at timestamptz, updated_at timestamptz, is_editors_letter boolean not null default false,
  title text, tagline text, category text, body text, photos text, videos text, products text,
  translations text not null default '{}'
);
insert into pg_temp.contributions(id,status) values (1,'submitted'),(2,'submitted'),(3,'submitted'),(4,'draft');
alter table pg_temp.contributions enable row level security;
create policy "Anyone can read submitted contributions" on pg_temp.contributions for select using(status='submitted');
create policy test_owner on pg_temp.contributions for all to authenticated
  using(user_id=current_setting('rd.test_user')::uuid)
  with check(user_id=current_setting('rd.test_user')::uuid);
create policy test_editor on pg_temp.contributions for update to authenticated using(
  exists (select 1 from pg_temp.profiles where id=current_setting('rd.test_user')::uuid and is_admin));
grant select on pg_temp.profiles,pg_temp.contributions to anon,authenticated;
grant insert,update on pg_temp.contributions to authenticated;
${fixture}

create function pg_temp.check_test(ok boolean, label text) returns void language plpgsql as $test$
begin
  if ok is distinct from true then raise exception 'FAILED: %', label; end if;
end $test$;
select pg_temp.check_test((select count(*)=4 from pg_temp.contributions where issue is null and not moderation_passed),'legacy rows held');
set local role authenticated;
insert into pg_temp.contributions(id,status,title,moderation_passed,issue) values (10,'submitted','one',true,'2');
select pg_temp.check_test((select issue='1' and not moderation_passed from pg_temp.contributions where id=10),'deadline inclusive and pending');
set local rd.test_time = '2027-01-15 23:00:00+00';
update pg_temp.contributions set status='submitted' where id=4;
select pg_temp.check_test((select issue is null and not moderation_passed from pg_temp.contributions where id=4),'no invented March cutoff');
do $test$
begin
  begin
    update pg_temp.contributions set moderation_passed=true where id=10;
    raise exception 'Author approved own submission';
  exception when insufficient_privilege then null;
  end;
end $test$;
set local rd.test_user = '22222222-2222-4222-8222-222222222222';
update pg_temp.contributions set issue='1',moderation_passed=true where id in (1,10);
update pg_temp.contributions set issue='2',moderation_passed=true where id=2;
insert into pg_temp.contributions(id,status,is_editors_letter) values
  (11,'submitted',true),(12,'submitted',true),(13,'submitted',true);
update pg_temp.contributions set issue='1',moderation_passed=true where id=11;
update pg_temp.contributions set issue='2',moderation_passed=true where id=12;
do $test$
begin
  begin
    update pg_temp.contributions set issue='1',moderation_passed=true where id=13;
    raise exception 'Duplicate editorial letter';
  exception when unique_violation then null;
  end;
end $test$;
update pg_temp.contributions set body='revised' where id=1;
select pg_temp.check_test((select not moderation_passed and review_revision=3 from pg_temp.contributions where id=1),'edits revoke approval');
update pg_temp.contributions set issue='1',moderation_passed=true where id=1 and review_revision=2;
select pg_temp.check_test((select not moderation_passed from pg_temp.contributions where id=1),'stale decision ignored');
set local rd.test_time = '2027-01-31 22:59:59+00';
select pg_temp.check_test((select count(*)=0 from pg_temp.published_contributions),'no early release to editors');
set local role anon;
select pg_temp.check_test((select count(*)=0 from pg_temp.contributions),'anonymous embargo');
set local rd.test_time = '2027-01-31 23:00:00+00';
select pg_temp.check_test((select array_agg(id order by id)=array[10,11]::bigint[] from pg_temp.contributions),'February release');
set local rd.test_time = '2027-02-28 23:00:00+00';
select pg_temp.check_test((select array_agg(id order by id)=array[2,12]::bigint[] from pg_temp.published_contributions where issue='2'),'March only');
select pg_temp.check_test((select count(*)=2 from pg_temp.published_contributions where issue='1'),'February archive');
reset role;
select 'publication tests passed' as result;
rollback;`);
