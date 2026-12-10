begin;

create function public.delete_workspace_member(target_band uuid, target_user uuid, target_profile uuid)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := (select auth.uid());
  actor_roles text[];
  old_roles text[];
  account_deleted boolean := false;
begin
  perform 1 from public.bands where id = target_band for update;
  perform public.assert_workspace_admin(target_band, actor);
  if target_user is null and target_profile is null then raise exception 'Member is required' using errcode = '22023'; end if;
  if target_user = actor then raise exception 'You cannot delete your own membership' using errcode = '42501'; end if;

  if target_user is not null then
    select roles into actor_roles from public.band_members where band_id = target_band and user_id = actor;
    select roles into old_roles from public.band_members where band_id = target_band and user_id = target_user;
    if old_roles is null then raise exception 'Member not found in this band' using errcode = 'P0002'; end if;
    if 'owner' = any(old_roles) and not ('owner' = any(actor_roles)) then
      raise exception 'Only an owner can delete another owner' using errcode = '42501';
    end if;
    delete from public.band_members where band_id = target_band and user_id = target_user;
    delete from public.member_profiles where band_id = target_band and (user_id = target_user or id = target_profile);
    -- Keep the login only if it still belongs to another band or authored uploaded PDFs.
    if not exists (select 1 from public.band_members where user_id = target_user)
      and not exists (select 1 from public.music_sheets where uploaded_by = target_user) then
      delete from auth.users where id = target_user;
      account_deleted := true;
    end if;
  else
    delete from public.member_profiles where band_id = target_band and id = target_profile and user_id is null;
    if not found then raise exception 'Member not found in this band' using errcode = 'P0002'; end if;
  end if;
  return jsonb_build_object('deleted', true, 'account_deleted', account_deleted);
end;
$$;
revoke all on function public.delete_workspace_member(uuid, uuid, uuid) from public, anon;
grant execute on function public.delete_workspace_member(uuid, uuid, uuid) to authenticated;

notify pgrst, 'reload schema';
commit;
