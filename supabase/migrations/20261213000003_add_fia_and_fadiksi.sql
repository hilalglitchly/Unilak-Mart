-- Add Fakultas Ilmu Administrasi (FIA) and update FKIP -> Fadiksi (Fakultas Pendidikan dan Vokasi)
update public.faculties
set name = 'Fadiksi'
where slug = 'fkip' or name = 'FKIP';

insert into public.faculties (slug, name, active, sort_order)
values ('fia', 'FIA', true, 9)
on conflict (slug) do update set name = excluded.name, active = true;

update public.faculties
set sort_order = 10
where slug = 'pascasarjana';

update public.listings
set faculty = 'Fadiksi'
where faculty = 'FKIP';

update public.profiles
set faculty = 'Fadiksi'
where faculty = 'FKIP';
