begin;

alter table public.song_parts add column tone text not null default '' check (length(tone) <= 2);
alter table public.song_parts drop constraint song_parts_url_check;
alter table public.song_parts alter column url set default '';
alter table public.song_parts add constraint song_parts_url_check check (url = '' or url ~ '^https://');

-- PostgREST upserts rewrite every payload column, including the key columns.
grant insert, update (song_id, instrument, tone, url), delete on public.song_parts to authenticated;
create policy song_parts_insert on public.song_parts for insert to authenticated
with check (exists (select 1 from public.songs where songs.id = song_parts.song_id and public.can_edit_music(songs.band_id)));
create policy song_parts_update on public.song_parts for update to authenticated
using (exists (select 1 from public.songs where songs.id = song_parts.song_id and public.can_edit_music(songs.band_id)))
with check (exists (select 1 from public.songs where songs.id = song_parts.song_id and public.can_edit_music(songs.band_id)));
create policy song_parts_delete on public.song_parts for delete to authenticated
using (exists (select 1 from public.songs where songs.id = song_parts.song_id and public.can_edit_music(songs.band_id)));

notify pgrst, 'reload schema';
commit;
