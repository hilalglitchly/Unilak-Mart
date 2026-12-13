-- Pisahkan policy tulis admin pada tabel referensi (categories, faculties, cod_spots)
-- agar tidak tumpang tindih dengan policy SELECT *_auth_read (menghilangkan peringatan multiple_permissive_policies)

drop policy if exists "categories_admin_write" on public.categories;
create policy "categories_admin_insert" on public.categories
  for insert to authenticated with check ((select private.is_admin()));
create policy "categories_admin_update" on public.categories
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "categories_admin_delete" on public.categories
  for delete to authenticated using ((select private.is_admin()));

drop policy if exists "faculties_admin_write" on public.faculties;
create policy "faculties_admin_insert" on public.faculties
  for insert to authenticated with check ((select private.is_admin()));
create policy "faculties_admin_update" on public.faculties
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "faculties_admin_delete" on public.faculties
  for delete to authenticated using ((select private.is_admin()));

drop policy if exists "cod_spots_admin_write" on public.cod_spots;
create policy "cod_spots_admin_insert" on public.cod_spots
  for insert to authenticated with check ((select private.is_admin()));
create policy "cod_spots_admin_update" on public.cod_spots
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "cod_spots_admin_delete" on public.cod_spots
  for delete to authenticated using ((select private.is_admin()));
