-- All release decisions use Berlin civil dates, including the full deadline day.
-- Keep unassigned legacy submissions in the review queue. Never infer approval.
create table public.publication_issues (
  issue text primary key check (issue ~ '^[1-9][0-9]{0,7}$'),
  launch date not null unique,
  deadline date check (deadline < launch)
);
alter table public.publication_issues enable row level security;
revoke all on public.publication_issues from public, anon, authenticated;
grant select on public.publication_issues to anon, authenticated;
create policy "Read publication dates" on public.publication_issues for select using (true);

-- March has a confirmed launch but no confirmed submission deadline.
insert into public.publication_issues (issue, launch, deadline)
values ('1', '2027-02-01', '2027-01-15'), ('2', '2027-03-01', null);

create view public.publication_calendar with (security_invoker = true) as
select issue, launch, deadline,
       launch <= (statement_timestamp() at time zone 'Europe/Berlin')::date as released,
       deadline >= (statement_timestamp() at time zone 'Europe/Berlin')::date as accepting
from public.publication_issues;
revoke all on public.publication_calendar from public, anon, authenticated;
grant select on public.publication_calendar to anon, authenticated;

alter table public.contributions
  add column review_revision integer not null default 1,
  add constraint contributions_issue_fk foreign key (issue) references public.publication_issues(issue);

-- An editor's letter belongs to exactly one edition, even on concurrent approvals.
create unique index contributions_one_letter_per_issue
  on public.contributions (issue)
  where status = 'submitted' and moderation_passed is true and is_editors_letter is true;
create index contributions_released_by_issue
  on public.contributions (issue, updated_at desc)
  where status = 'submitted' and moderation_passed is true;

-- Author and admin access is separate from the public read path.
drop policy "Anyone can read submitted contributions" on public.contributions;
create policy "Read released columns" on public.contributions for select using (
  status = 'submitted' and moderation_passed is true
  and issue in (select issue from public.publication_calendar where released)
);
create policy "Editors review submitted columns" on public.contributions
  for select to authenticated using (
    status in ('submitted', 'removed')
    and exists (select 1 from public.profiles where id = (select auth.uid()) and is_admin is true)
  );

-- Use the same public projection even when the viewer is the author or an editor.
-- Project only public byline fields. Avoid requiring PostgREST to infer a view relationship.
create view public.published_contributions with (security_invoker = true) as
select c.id, c.user_id, c.title, c.tagline, c.category, c.body, c.photos,
       c.videos, c.products, c.translations, c.updated_at, c.issue,
       c.is_editors_letter, i.launch as issue_launch,
       jsonb_build_object('name',p.name,'avatar',p.avatar,'bio',p.bio) as profiles
from public.contributions c
join public.publication_calendar i on i.issue = c.issue
left join public.profiles p on p.id = c.user_id
where i.released and c.status = 'submitted' and c.moderation_passed is true;
revoke all on public.published_contributions from public, anon, authenticated;
grant select on public.published_contributions to anon, authenticated;

-- moderation_passed records the editor's decision on a specific revision.
-- The AI check in the editor is a preflight only. It never grants publication.
create function public.guard_issue_publication()
returns trigger language plpgsql security invoker set search_path = '' as $$
declare
  editor boolean;
  changed boolean := false;
  submitting boolean;
begin
  editor := current_user in ('postgres', 'service_role') or exists (
    select 1 from public.profiles where id = (select auth.uid()) and is_admin is true
  );
  -- Account deletion uses ON DELETE SET NULL. Preserve previously released
  -- writing when Postgres detaches the deleted account via its FK action.
  if tg_op = 'UPDATE' and pg_trigger_depth() > 1 and old.user_id is not null
     and new.user_id is null and (to_jsonb(new) - 'user_id') = (to_jsonb(old) - 'user_id') then
    return new;
  end if;
  if tg_op = 'INSERT' then
    new.review_revision := 1;
    submitting := new.status = 'submitted';
    if not editor and (new.is_editors_letter or new.status is null or new.status not in ('draft','submitted')) then
      raise exception 'Only editors can designate an editorial letter or remove a submission' using errcode = '42501';
    end if;
    if not editor then new.translations := '{}'; end if;
  else
    submitting := new.status = 'submitted' and old.status is distinct from 'submitted';
    changed := row(new.title,new.tagline,new.body,new.category,new.photos,new.products,
                   new.videos,new.is_editors_letter,new.user_id)
      is distinct from row(old.title,old.tagline,old.body,old.category,old.photos,old.products,
                           old.videos,old.is_editors_letter,old.user_id);
    if not editor and (
      old.status is distinct from 'draft' or new.status is null or new.status not in ('draft','submitted')
      or new.is_editors_letter is distinct from old.is_editors_letter
      or new.translations is distinct from old.translations
    ) then
      raise exception 'Only a draft can be edited by its author' using errcode = '42501';
    end if;
    if changed then new.translations := '{}'; end if;
    -- Server translation cache writes do not change the original revision.
    new.review_revision := old.review_revision + case when changed or
      row(new.status,new.issue,new.moderation_passed) is distinct from
      row(old.status,old.issue,old.moderation_passed) then 1 else 0 end;
  end if;

  if new.status is distinct from 'submitted' then
    new.moderation_passed := false;
    if new.status = 'draft' then new.issue := null; end if;
  elsif submitting then
    -- A submission is always pending. The calendar assigns a candidate only.
    new.submitted_at := statement_timestamp();
    new.moderation_passed := false;
    new.issue := (select issue from public.publication_calendar where accepting order by launch limit 1);
  elsif changed then
    new.moderation_passed := false;
  elsif new.moderation_passed is true then
    if new.issue is null then raise exception 'Select an issue before approval'; end if;
    if new.issue is distinct from old.issue or old.moderation_passed is not true then
      if not editor then raise exception 'Editorial approval required' using errcode = '42501'; end if;
      if old.moderation_passed is true then
        raise exception 'Withdraw approval before changing the issue';
      end if;
      if not exists (select 1 from public.publication_calendar where issue = new.issue and not released) then
        raise exception 'Select a forthcoming issue';
      end if;
    end if;
  end if;
  return new;
end;
$$;
revoke execute on function public.guard_issue_publication() from public, anon, authenticated;
create trigger guard_issue_publication before insert or update on public.contributions
for each row execute function public.guard_issue_publication();
