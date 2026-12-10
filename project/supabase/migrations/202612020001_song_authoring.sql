begin;

alter table public.songs
  add column updated_at timestamptz,
  add column updated_by uuid references auth.users(id) on delete set null,
  add column updated_by_name text not null default '' check (length(updated_by_name) <= 160);

create function public.stamp_song_author()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := (select auth.uid());
  actor_name text;
begin
  -- Seeds and service-role maintenance run without a user and keep their values.
  if actor is null then return new; end if;
  select coalesce(nullif(btrim(profiles.name), ''), split_part(users.email, '@', 1))
    into actor_name
    from auth.users as users
    left join public.member_profiles as profiles
      on profiles.band_id = new.band_id and profiles.email = lower(users.email)
    where users.id = actor;
  new.updated_at := now();
  new.updated_by := actor;
  new.updated_by_name := left(coalesce(actor_name, ''), 160);
  return new;
end;
$$;
revoke all on function public.stamp_song_author() from public, anon, authenticated;

create trigger songs_stamp_author before insert or update on public.songs
for each row execute function public.stamp_song_author();

grant insert (band_id, sort_order, rhythm, title, artist, key_c, key_eb, video_url, audio_url) on public.songs to authenticated;
create policy songs_insert on public.songs for insert to authenticated
with check (public.can_edit_music(band_id));

notify pgrst, 'reload schema';
commit;
