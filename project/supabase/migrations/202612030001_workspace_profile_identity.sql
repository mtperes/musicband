begin;

create policy members_read_own_profile on public.member_profiles for select to authenticated
using (user_id = (select auth.uid()));

create function public.sync_site_recipient_username()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare
  account_email text;
  previous_username text;
  next_username text;
begin
  select lower(users.email) into account_email from auth.users as users
    where users.id = new.user_id or (new.user_id is null and lower(users.email) = new.email)
    limit 1;
  previous_username := case when tg_op = 'UPDATE' then nullif(old.username, '') end;
  previous_username := coalesce(previous_username, case
    when account_email = 'mt.peresn@gmail.com' then 'admin'
    when account_email like '%@members.sardinhas-nomades.invalid' then split_part(account_email, '@', 1)
  end);
  next_username := coalesce(nullif(new.username, ''), case
    when account_email = 'mt.peresn@gmail.com' then 'admin'
    when account_email like '%@members.sardinhas-nomades.invalid' then split_part(account_email, '@', 1)
  end);
  if previous_username is not null and next_username is not null and previous_username <> next_username then
    update public.band_site_settings set
      contact_usernames = array_replace(contact_usernames, previous_username, next_username),
      published_contact_usernames = array_replace(published_contact_usernames, previous_username, next_username),
      revision = revision + 1
    where band_id = new.band_id and (previous_username = any(contact_usernames) or previous_username = any(published_contact_usernames));
  end if;
  return new;
end;
$$;
revoke all on function public.sync_site_recipient_username() from public, anon, authenticated;

create trigger member_profile_site_recipients
after insert or update of username on public.member_profiles
for each row execute function public.sync_site_recipient_username();

do $$
declare
  profile record;
begin
  for profile in
    select profiles.band_id, profiles.username, case
      when lower(users.email) = 'mt.peresn@gmail.com' then 'admin'
      when users.email like '%@members.sardinhas-nomades.invalid' then split_part(users.email, '@', 1)
    end as previous_username
    from public.member_profiles as profiles
    join auth.users as users on users.id = profiles.user_id or (profiles.user_id is null and lower(users.email) = profiles.email)
    where profiles.username <> ''
  loop
    if profile.previous_username is not null and profile.previous_username <> profile.username then
      update public.band_site_settings set
        contact_usernames = array_replace(contact_usernames, profile.previous_username, profile.username),
        published_contact_usernames = array_replace(published_contact_usernames, profile.previous_username, profile.username),
        revision = revision + 1
      where band_id = profile.band_id and (profile.previous_username = any(contact_usernames) or profile.previous_username = any(published_contact_usernames));
    end if;
  end loop;
end;
$$;

notify pgrst, 'reload schema';
commit;