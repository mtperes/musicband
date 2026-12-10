begin;

grant update (rhythm, title, artist, key_c, key_eb, video_url, audio_url) on public.songs to authenticated;
create policy songs_update on public.songs for update to authenticated
using (public.can_edit_music(band_id))
with check (public.can_edit_music(band_id));

-- Usernames are admin-managed aliases in member_profiles, separate from the Auth email.
create function public.current_workspace_username()
returns text language sql stable security definer set search_path = ''
as $$
  select coalesce(
    (select profiles.username from public.member_profiles as profiles
      join auth.users as users on users.id = (select auth.uid())
      where profiles.username <> '' and (profiles.user_id = users.id or (profiles.user_id is null and profiles.email = lower(users.email)))
      order by (profiles.user_id = users.id) desc nulls last, profiles.username limit 1),
    (select case when users.email = 'mt.peresn@gmail.com' then 'admin'
        when users.email like '%@members.sardinhas-nomades.invalid' then split_part(users.email, '@', 1)
        else users.email::text end
      from auth.users as users where users.id = (select auth.uid()))
  );
$$;
revoke all on function public.current_workspace_username() from public, anon;
grant execute on function public.current_workspace_username() to authenticated;

notify pgrst, 'reload schema';
commit;
