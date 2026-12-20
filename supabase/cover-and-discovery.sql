-- Preserve existing profiles and pending submissions. No author is opted in by default.
alter table public.profiles
  add column discover_before_publication boolean not null default false,
  add column writing_topic text check (writing_topic in
    ('culture','sport','cinema','music','fashion','food','literature','travel','art','nightlife','beauty','astrology','design','tech'));

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('cover-entries','cover-entries',false,52428800,
  array['image/jpeg','image/png','image/tiff','application/pdf']);

create policy "Deposit cover files during the open call" on storage.objects
  for insert to anon, authenticated with check (
    bucket_id='cover-entries'
    and name ~ '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}/(art[.](jpg|png|tiff|pdf)|sketch[.](jpg|png|tiff))$'
    and exists(select from public.publication_calendar where issue='1' and accepting is true)
  );

alter table public.cover_submissions add column artwork_path text unique,
  add column sketch_path text unique;
create policy "Editorial cover inbox" on public.cover_submissions
  for select to authenticated using (
    exists(select from public.profiles where id=(select auth.uid()) and is_admin is true)
  );
create policy "Editors download submitted artwork" on storage.objects
  for select to authenticated using (
    bucket_id='cover-entries'
    and exists(select from public.profiles where id=(select auth.uid()) and is_admin is true)
    and exists(select from public.cover_submissions c where storage.objects.name in (c.artwork_path,c.sketch_path))
  );

-- Validate storage metadata in a non-callable trigger, without public read access.
create function public.validate_cover_entry() returns trigger
  language plpgsql security definer set search_path = '' as $$
begin
  if new.artwork_path is null or new.artwork_path !~ '/art[.](jpg|png|tiff|pdf)$'
    or (new.sketch_filename is null) <> (new.sketch_path is null)
    or coalesce(length(trim(new.name)),0) not between 1 and 200
    or coalesce(length(trim(new.email)),0) not between 3 and 320
    or coalesce(length(trim(new.drift_answer)),0) not between 1 and 8000
    or coalesce(length(new.filename),0) not between 1 and 512
    or not exists(select from public.publication_calendar where issue='1' and accepting is true)
    then raise exception 'Invalid cover entry or closed call'; end if;
  select (o.metadata->>'size')::bigint into new.filesize
    from storage.objects o where o.bucket_id='cover-entries' and o.name=new.artwork_path;
  if new.filesize is null or new.filesize not between 1 and 52428800 then
    raise exception 'Missing artwork';
  end if;
  if new.sketch_path is not null and (new.sketch_path !~ '/sketch[.](jpg|png|tiff)$'
    or not exists(select from storage.objects o where o.bucket_id='cover-entries'
       and o.name=new.sketch_path and (o.metadata->>'size')::bigint between 1 and 52428800))
    then raise exception 'Missing sketch'; end if;
  new.moderation_passed := false;
  new.submitted_at := statement_timestamp();
  new.issue := 'No. 1 · February 2027';
  -- A retry after a lost response must not create another submission.
  if exists(select from public.cover_submissions c where c.artwork_path=new.artwork_path
            and c.sketch_path is not distinct from new.sketch_path and c.email=new.email
            and c.name=new.name and c.drift_answer=new.drift_answer
            and c.social is not distinct from new.social and c.location is not distinct from new.location)
    then return null; end if;
  return new;
end;
$$;
revoke all on function public.validate_cover_entry() from public, anon, authenticated;
create trigger validate_cover_entry before insert on public.cover_submissions
  for each row execute function public.validate_cover_entry();

-- Sharing is per issue. A new month requires another explicit choice.
alter table public.public_issues add column shared_issue text;
create view public.shared_contents with (security_invoker=true) as
select s.user_id as reader_id,p.name as reader_name,a.issue,a.id as article_id,
       a.title,a.category,a.profiles->>'name' as author_name
from public.public_issues s
join public.profiles p on p.id=s.user_id
join public.follows f on f.user_id=s.user_id and f.contributor_id<>s.user_id::text
join public.published_contributions a on a.user_id::text=f.contributor_id and a.issue=s.shared_issue
where s.opted_in is true and a.is_editors_letter is false
  and a.issue=(select issue from public.publication_calendar where released order by launch desc limit 1);
revoke all on public.shared_contents from public, anon, authenticated;
grant select on public.shared_contents to authenticated;
