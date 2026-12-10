begin;

alter table public.song_parts drop constraint if exists song_parts_instrument_check;
alter table public.song_parts add constraint song_parts_instrument_check
  check (length(trim(instrument)) between 1 and 100);

commit;
