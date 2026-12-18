-- Prevent API clients from granting themselves administrative privileges.
-- Keep ordinary profile edits and trusted database administration working.
create or replace function public.protect_profile_admin_flag()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if current_user in ('anon', 'authenticated') then
    if TG_OP = 'INSERT' then
      if NEW.is_admin is distinct from false then
        raise exception 'Admin privileges cannot be assigned by clients' using errcode = '42501';
      end if;
    elsif NEW.is_admin is distinct from OLD.is_admin then
      raise exception 'Admin privileges cannot be changed by clients' using errcode = '42501';
    end if;
  end if;
  return NEW;
end;
$$;

drop trigger if exists protect_profile_admin_flag on public.profiles;
create trigger protect_profile_admin_flag
before insert or update on public.profiles
for each row execute function public.protect_profile_admin_flag();
