-- Normalize Unilak faculty abbreviations (Teknik -> FT, Kehutanan -> Fahutsains) and add Pascasarjana
update public.faculties
set name = 'FT'
where slug = 'teknik' or name = 'Teknik';

update public.faculties
set name = 'Fahutsains'
where slug = 'kehutanan' or name = 'Kehutanan';

insert into public.faculties (slug, name, active, sort_order)
values ('pascasarjana', 'Pascasarjana', true, 9)
on conflict (slug) do update set name = excluded.name, active = true;

update public.listings
set faculty = 'FT'
where faculty = 'Teknik';

update public.listings
set faculty = 'Fahutsains'
where faculty = 'Kehutanan';

update public.profiles
set faculty = 'FT'
where faculty = 'Teknik';

update public.profiles
set faculty = 'Fahutsains'
where faculty = 'Kehutanan';
