-- Audit Security & Performance Hardening Migration
-- 1. Hardening create_cod_order (kuota kuantitas, validasi spot penjual, zona waktu WIB, kode 6-hex)
create or replace function public.create_cod_order(
  p_listing_id bigint,
  p_quantity integer,
  p_cod_spot_id text,
  p_proposed_time text,
  p_note text default ''
)
returns public.orders
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
  caller_verified boolean;
  item public.listings%rowtype;
  spot public.cod_spots%rowtype;
  new_order public.orders%rowtype;
  order_code text;
begin
  if uid is null then
    raise exception 'Anda harus masuk untuk membuat pesanan.' using errcode = '42501';
  end if;

  select (ktm_status = 'Terverifikasi' and deleted_at is null and not is_suspended)
  into caller_verified
  from public.profiles where id = uid;

  if not coalesce(caller_verified, false) then
    raise exception 'Akun Anda harus berstatus Terverifikasi KTM untuk memesan.' using errcode = '42501';
  end if;

  if p_quantity is null or p_quantity < 1 or p_quantity > 50 then
    raise exception 'Jumlah pesanan harus antara 1 sampai 50.' using errcode = '22023';
  end if;

  select * into item from public.listings where id = p_listing_id for update;
  if not found or item.status <> 'Aktif' then
    raise exception 'Listing ini tidak tersedia untuk dipesan.' using errcode = 'P0001';
  end if;

  if item.seller_id is null then
    raise exception 'Listing contoh pratinjau tidak dapat dipesan sebagai transaksi nyata.' using errcode = 'P0001';
  end if;

  if item.seller_id = uid then
    raise exception 'Anda tidak dapat memesan listing milik sendiri.' using errcode = 'P0001';
  end if;

  if not item.always_available and item.stock < p_quantity then
    raise exception 'Stok listing tidak mencukupi jumlah pesanan.' using errcode = 'P0001';
  end if;

  select * into spot from public.cod_spots where id = p_cod_spot_id and active = true;
  if not found then
    raise exception 'Spot COD yang dipilih tidak aktif.' using errcode = 'P0001';
  end if;

  if coalesce(array_length(item.cod_spot_ids, 1), 0) > 0
     and not (p_cod_spot_id = any(item.cod_spot_ids)) then
    raise exception 'Spot COD yang dipilih tidak didukung oleh penjual listing ini.' using errcode = '22023';
  end if;

  if not item.always_available then
    update public.listings
    set
      stock = stock - p_quantity,
      status = case when (stock - p_quantity) <= 0 then 'Terjual' else status end,
      updated_at = now()
    where id = item.id;
  end if;

  order_code := 'COD-' || to_char(now() at time zone 'Asia/Jakarta', 'YYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));

  insert into public.orders (
    code, listing_id, listing_title, buyer_id, seller_id,
    quantity, unit_price, cod_spot_id, cod_spot_name, proposed_time, note, status
  ) values (
    order_code, item.id, item.title, uid, item.seller_id,
    p_quantity, item.price, spot.id, spot.name, trim(p_proposed_time), coalesce(trim(p_note), ''), 'Menunggu'
  ) returning * into new_order;

  insert into public.notifications (user_id, title, message, href) values
    (item.seller_id, 'Pesanan COD Baru ' || order_code,
      'Ada permintaan COD untuk "' || item.title || '" di ' || spot.name || '.', '/pesanan'),
    (uid, 'Pesanan ' || order_code || ' Terkirim',
      'Menunggu konfirmasi penjual untuk jadwal di ' || spot.name || '.', '/pesanan');

  return new_order;
end;
$$;

-- 2. Hardening submit_ktm_request (blokir akun suspended/terhapus, validasi NIM & kepemilikan path foto KTM, cegah duplikasi antrean Menunggu)
create or replace function public.submit_ktm_request(
  p_identifier_number text,
  p_name text,
  p_unit_or_prodi text,
  p_faculty text,
  p_wa text,
  p_pdp_consent boolean,
  p_photo_path text
)
returns public.ktm_verifications
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
  prof public.profiles%rowtype;
  rec public.ktm_verifications%rowtype;
  clean_nim text := trim(coalesce(p_identifier_number, ''));
  clean_name text := trim(coalesce(p_name, ''));
  clean_prodi text := trim(coalesce(p_unit_or_prodi, ''));
  clean_faculty text := trim(coalesce(p_faculty, ''));
  clean_wa text := trim(coalesce(p_wa, ''));
  clean_photo text := trim(coalesce(p_photo_path, ''));
  expected_prefix text;
begin
  if uid is null then
    raise exception 'Sesi pengguna tidak ditemukan.' using errcode = '42501';
  end if;

  select * into prof from public.profiles where id = uid for update;
  if not found or prof.deleted_at is not null or prof.is_suspended then
    raise exception 'Akun tidak aktif atau sedang ditangguhkan.' using errcode = '42501';
  end if;

  if not coalesce(p_pdp_consent, false) then
    raise exception 'Persetujuan UU PDP wajib dicentang.' using errcode = '22023';
  end if;

  if clean_nim !~ '^[0-9]{8,14}$' then
    raise exception 'NIM mahasiswa harus berisi 8 sampai 14 digit angka.' using errcode = '22023';
  end if;

  if char_length(clean_name) < 2 or char_length(regexp_replace(clean_wa, '[^0-9]', '', 'g')) < 10 then
    raise exception 'Nama lengkap dan nomor WhatsApp aktif wajib diisi.' using errcode = '22023';
  end if;

  expected_prefix := uid::text || '/';
  if position(expected_prefix in clean_photo) <> 1
     or position('..' in clean_photo) > 0
     or position('\' in clean_photo) > 0 then
    raise exception 'Path berkas foto KTM tidak valid.' using errcode = '22023';
  end if;

  update public.profiles
  set
    identifier_number = clean_nim,
    name = clean_name,
    unit_or_prodi = clean_prodi,
    faculty = coalesce(nullif(clean_faculty, ''), faculty),
    wa = clean_wa,
    pdp_consent = true,
    pdp_consent_at = coalesce(pdp_consent_at, now()),
    ktm_status = 'Menunggu',
    ktm_reason = null,
    ktm_photo_path = clean_photo,
    updated_at = now()
  where id = uid;

  update public.ktm_verifications
  set
    identifier_number = clean_nim,
    photo_path = clean_photo,
    rejection_reason = null,
    photo_delete_due_at = null,
    photo_deleted_at = null,
    created_at = now()
  where id = (
    select id from public.ktm_verifications
    where user_id = uid and status = 'Menunggu'
    order by created_at desc
    limit 1
  )
  returning * into rec;

  if not found then
    insert into public.ktm_verifications (user_id, identifier_type, identifier_number, photo_path, status)
    values (uid, 'nim', clean_nim, clean_photo, 'Menunggu')
    returning * into rec;
  end if;

  insert into public.notifications (user_id, title, message, href) values
    (uid, 'Dokumen KTM Diterima',
      'Foto KTM disimpan di bucket privat dan masuk antrean verifikasi administrator.', '/profil');

  return rec;
end;
$$;

-- 3. Perbaiki review_ktm_request: jangan set photo_deleted_at sebelum file Storage benar-benar terhapus
create or replace function public.review_ktm_request(
  p_verification_id bigint,
  p_decision text,
  p_reason text default null
)
returns public.ktm_verifications
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
  rec public.ktm_verifications%rowtype;
begin
  if not (select private.is_admin()) then
    raise exception 'Hanya administrator yang dapat memproses verifikasi KTM.' using errcode = '42501';
  end if;
  if p_decision not in ('Terverifikasi', 'Ditolak') then
    raise exception 'Keputusan verifikasi tidak valid.' using errcode = '22023';
  end if;

  update public.ktm_verifications
  set
    status = p_decision,
    rejection_reason = case when p_decision = 'Ditolak' then trim(coalesce(p_reason, 'Foto KTM tidak terbaca.')) else null end,
    reviewed_by = uid,
    reviewed_at = now(),
    photo_delete_due_at = case when p_decision = 'Terverifikasi' then now() else now() + interval '7 days' end,
    photo_deleted_at = null
  where id = p_verification_id
  returning * into rec;

  if not found then
    raise exception 'Antrean verifikasi tidak ditemukan.' using errcode = 'P0001';
  end if;

  update public.profiles
  set
    ktm_status = p_decision,
    ktm_reason = rec.rejection_reason,
    ktm_photo_path = case when p_decision = 'Terverifikasi' then null else ktm_photo_path end,
    updated_at = now()
  where id = rec.user_id;

  insert into public.notifications (user_id, title, message, href) values
    (rec.user_id,
      case when p_decision = 'Terverifikasi' then 'Verifikasi KTM Disetujui' else 'Verifikasi KTM Ditolak' end,
      case when p_decision = 'Terverifikasi'
        then 'Akun Anda kini berstatus Terverifikasi dan foto KTM dijadwalkan hapus segera.'
        else coalesce(rec.rejection_reason, 'Silakan unggah ulang foto KTM yang jelas.')
      end,
      '/profil');

  return rec;
end;
$$;

-- 4. RPC batch WA untuk menghapus pola N+1 pada refreshSupabaseData
create or replace function public.get_my_orders_counterparty_wa()
returns table (order_id bigint, counterparty_name text, counterparty_wa text)
language sql
stable
security definer
set search_path = ''
as $$
  select
    o.id as order_id,
    p.name as counterparty_name,
    p.wa as counterparty_wa
  from public.orders o
  join public.profiles p
    on p.id = case when o.buyer_id = (select auth.uid()) then o.seller_id else o.buyer_id end
  where (select auth.uid()) is not null
    and (o.buyer_id = (select auth.uid()) or o.seller_id = (select auth.uid()))
    and o.status in ('Dijadwalkan', 'Sudah Diserahkan')
    and p.deleted_at is null;
$$;

revoke all on function public.get_my_orders_counterparty_wa() from public, anon;
grant execute on function public.get_my_orders_counterparty_wa() to authenticated, service_role;

-- 5. Bersihkan fungsi & indeks tidak terpakai (orders_cod_spot_idx dipertahankan sebagai index foreign key)
drop function if exists private.lookup_email_by_identifier(text);
drop index if exists public.profiles_faculty_idx;
