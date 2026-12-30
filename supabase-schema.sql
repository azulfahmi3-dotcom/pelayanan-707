-- ============================================================================
-- SCHEMA SUPABASE - MONITORING PELAYANAN 707 (JADWAL TPT & HELPDESK)
-- ============================================================================
-- Cara pakai:
-- 1. Buka Supabase Dashboard -> SQL Editor -> New Query
-- 2. Copy-paste seluruh isi file ini lalu klik RUN.
-- 3. Di Supabase Dashboard -> Authentication -> Sign In / Providers:
--    Matikan "Allow new users to sign up" agar hanya koordinator yang bisa login.
-- 4. Buat 1 akun Koordinator di Authentication -> Users -> Add user
--    (email & password) untuk mengunggah / menukar jadwal dari portal.
-- ============================================================================

create table if not exists public.piket_schedules (
  schedule_date date primary key,
  tpt_pagi text[] not null default '{}',
  hd_pagi text[] not null default '{}',
  tpt_siang text[] not null default '{}',
  hd_siang text[] not null default '{}',
  updated_at timestamptz not null default now()
);

-- Fungsi trigger untuk memperbarui kolom updated_at secara otomatis
create or replace function public.set_piket_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_piket_schedules_updated_at on public.piket_schedules;
create trigger trg_piket_schedules_updated_at
before update on public.piket_schedules
for each row
execute function public.set_piket_updated_at();

-- Hak akses Data API eksplisit
grant usage on schema public to anon, authenticated;
grant select on table public.piket_schedules to anon, authenticated;
grant insert, update, delete on table public.piket_schedules to authenticated;

-- Wajib aktifkan Row Level Security (RLS) pada tabel di schema public
alter table public.piket_schedules enable row level security;

-- 1. Baca jadwal: semua pegawai yang membuka portal dapat langsung membaca jadwal hari ini
drop policy if exists "piket_select_all" on public.piket_schedules;
create policy "piket_select_all"
on public.piket_schedules
for select
to anon, authenticated
using (true);

-- 2. Tambah/Ubah/Hapus jadwal: hanya akun Koordinator yang sudah login (authenticated)
drop policy if exists "piket_insert_authenticated" on public.piket_schedules;
create policy "piket_insert_authenticated"
on public.piket_schedules
for insert
to authenticated
with check (true);

drop policy if exists "piket_update_authenticated" on public.piket_schedules;
create policy "piket_update_authenticated"
on public.piket_schedules
for update
to authenticated
using (true)
with check (true);

drop policy if exists "piket_delete_authenticated" on public.piket_schedules;
create policy "piket_delete_authenticated"
on public.piket_schedules
for delete
to authenticated
using (true);

-- ============================================================================
-- DATA AWAL JADWAL DESEMBER 2026 (TANGGAL 1 - 16 DESEMBER 2026)
-- ============================================================================
insert into public.piket_schedules (schedule_date, tpt_pagi, hd_pagi, tpt_siang, hd_siang)
values
  ('2026-12-01', array['NEO MILLENNISA RAHMATULBASITH'], array['IMAS DIAN PURWANDANI'], array['SINDIA FIRANTI'], array['AHMAD ZULFAHMI']),
  ('2026-12-02', array['SINDIA FIRANTI'], array['SANDY MAHATMA PUTRA'], array['NEO MILLENNISA RAHMATULBASITH'], array['IMAS DIAN PURWANDANI']),
  ('2026-12-03', array['NEO MILLENNISA RAHMATULBASITH'], array['SLAMET RIYANTO'], array['SINDIA FIRANTI'], array['SANDY MAHATMA PUTRA']),
  ('2026-12-04', array['SINDIA FIRANTI'], array['AHMAD ZULFAHMI'], array['NEO MILLENNISA RAHMATULBASITH'], array['SANDY MAHATMA PUTRA']),
  ('2026-12-07', array['SINDIA FIRANTI'], array['AHMAD ZULFAHMI'], array['NEO MILLENNISA RAHMATULBASITH'], array['IMAS DIAN PURWANDANI']),
  ('2026-12-08', array['NEO MILLENNISA RAHMATULBASITH'], array['SANDY MAHATMA PUTRA'], array['SINDIA FIRANTI'], array['SLAMET RIYANTO']),
  ('2026-12-09', array['SINDIA FIRANTI'], array['AHMAD ZULFAHMI'], array['NEO MILLENNISA RAHMATULBASITH'], array['IMAS DIAN PURWANDANI']),
  ('2026-12-10', array['NEO MILLENNISA RAHMATULBASITH'], array['IMAS DIAN PURWANDANI'], array['SINDIA FIRANTI'], array['AHMAD ZULFAHMI']),
  ('2026-12-11', array['SINDIA FIRANTI'], array['SLAMET RIYANTO'], array['NEO MILLENNISA RAHMATULBASITH'], array['SANDY MAHATMA PUTRA']),
  ('2026-12-14', array['SINDIA FIRANTI'], array['SLAMET RIYANTO'], array['NEO MILLENNISA RAHMATULBASITH'], array['IMAS DIAN PURWANDANI']),
  ('2026-12-15', array['SINDIA FIRANTI'], array['AHMAD ZULFAHMI'], array['NEO MILLENNISA RAHMATULBASITH'], array['SANDY MAHATMA PUTRA']),
  ('2026-12-16', array['NEO MILLENNISA RAHMATULBASITH'], array['IMAS DIAN PURWANDANI'], array['SINDIA FIRANTI'], array['SANDY MAHATMA PUTRA']),
  ('2026-12-17', array['SINDIA FIRANTI'], array['SLAMET RIYANTO'], array['NEO MILLENNISA RAHMATULBASITH'], array['AHMAD ZULFAHMI']),
  ('2026-12-18', array['NEO MILLENNISA RAHMATULBASITH'], array['IMAS DIAN PURWANDANI'], array['SINDIA FIRANTI'], array['SLAMET RIYANTO']),
  ('2026-12-21', array['SINDIA FIRANTI'], array['AHMAD ZULFAHMI'], array['NEO MILLENNISA RAHMATULBASITH'], array['SANDY MAHATMA PUTRA']),
  ('2026-12-22', array['NEO MILLENNISA RAHMATULBASITH'], array['IMAS DIAN PURWANDANI'], array['SINDIA FIRANTI'], array['SLAMET RIYANTO']),
  ('2026-12-23', array['SINDIA FIRANTI'], array['SANDY MAHATMA PUTRA'], array['NEO MILLENNISA RAHMATULBASITH'], array['AHMAD ZULFAHMI']),
  ('2026-12-28', array['NEO MILLENNISA RAHMATULBASITH'], array['SLAMET RIYANTO'], array['SINDIA FIRANTI'], array['SANDY MAHATMA PUTRA']),
  ('2026-12-29', array['SINDIA FIRANTI'], array['IMAS DIAN PURWANDANI'], array['NEO MILLENNISA RAHMATULBASITH'], array['AHMAD ZULFAHMI']),
  ('2026-12-30', array['NEO MILLENNISA RAHMATULBASITH'], array['AHMAD ZULFAHMI'], array['SINDIA FIRANTI'], array['IMAS DIAN PURWANDANI']),
  ('2026-12-31', array['SINDIA FIRANTI'], array['SANDY MAHATMA PUTRA'], array['NEO MILLENNISA RAHMATULBASITH'], array['SLAMET RIYANTO'])
on conflict (schedule_date) do update
set
  tpt_pagi = excluded.tpt_pagi,
  hd_pagi = excluded.hd_pagi,
  tpt_siang = excluded.tpt_siang,
  hd_siang = excluded.hd_siang;

-- ============================================================================
-- TABEL DASHBOARD PENERIMAAN KPP PONTIANAK TIMUR
-- ============================================================================
create table if not exists public.penerimaan_kpp (
  id text primary key default 'latest',
  title text not null default 'Penerimaan KPP Pontianak Timur',
  date_title text not null default '15 Desember 2026',
  target numeric not null default 0,
  realisasi numeric not null default 0,
  realisasi_label text not null default 'Realisasi',
  prognosa_pct numeric not null default 95.03,
  nasional_pct numeric not null default 0,
  kanwil_pct numeric not null default 0,
  ranking_kanwil text not null default '',
  ranking_nasional text not null default '',
  growth_bruto_kpp numeric(8,2) not null default 0,
  growth_neto_kpp numeric(8,2) not null default 0,
  growth_bruto_kanwil numeric(8,2) not null default 0,
  growth_neto_kanwil numeric(8,2) not null default 0,
  growth_bruto_nasional numeric(8,2) not null default 0,
  growth_neto_nasional numeric(8,2) not null default 0,
  source_text text not null default '',
  slogan text not null default 'PPM Terjaga, PKM Tergali, PBP Berkembang, Penerimaan Gemilang',
  updated_at timestamptz not null default now()
);

-- Migrasi aman untuk tabel penerimaan_kpp yang sudah ada
alter table public.penerimaan_kpp
  add column if not exists ranking_kanwil text not null default '',
  add column if not exists ranking_nasional text not null default '',
  add column if not exists growth_bruto_kpp numeric(8,2) not null default 0,
  add column if not exists growth_neto_kpp numeric(8,2) not null default 0,
  add column if not exists growth_bruto_kanwil numeric(8,2) not null default 0,
  add column if not exists growth_neto_kanwil numeric(8,2) not null default 0,
  add column if not exists growth_bruto_nasional numeric(8,2) not null default 0,
  add column if not exists growth_neto_nasional numeric(8,2) not null default 0;

drop trigger if exists trg_penerimaan_kpp_updated_at on public.penerimaan_kpp;
create trigger trg_penerimaan_kpp_updated_at
before update on public.penerimaan_kpp
for each row
execute function public.set_piket_updated_at();

grant select, insert, update on table public.penerimaan_kpp to anon, authenticated;

alter table public.penerimaan_kpp enable row level security;

drop policy if exists "penerimaan_select_all" on public.penerimaan_kpp;
create policy "penerimaan_select_all"
on public.penerimaan_kpp
for select
to anon, authenticated
using (true);

drop policy if exists "penerimaan_insert_authenticated" on public.penerimaan_kpp;
drop policy if exists "penerimaan_insert_all" on public.penerimaan_kpp;
create policy "penerimaan_insert_all"
on public.penerimaan_kpp
for insert
to anon, authenticated
with check (true);

drop policy if exists "penerimaan_update_authenticated" on public.penerimaan_kpp;
drop policy if exists "penerimaan_update_all" on public.penerimaan_kpp;
create policy "penerimaan_update_all"
on public.penerimaan_kpp
for update
to anon, authenticated
using (true)
with check (true);

insert into public.penerimaan_kpp (
  id, title, date_title, target, realisasi, realisasi_label,
  prognosa_pct, nasional_pct, kanwil_pct,
  ranking_kanwil, ranking_nasional,
  growth_bruto_kpp, growth_neto_kpp,
  growth_bruto_kanwil, growth_neto_kanwil,
  growth_bruto_nasional, growth_neto_nasional,
  source_text, slogan
)
values (
  'latest',
  'Penerimaan KPP Pontianak Timur',
  '30 Desember 2026',
  4105790900000,
  3834947185608,
  'Realisasi s.d. 30 Desember 2026',
  95.03,
  97.30,
  91.78,
  '3',
  '145',
  12.45,
  8.62,
  9.18,
  6.34,
  7.85,
  -1.42,
  'Coretax, 30 Desember 2026 Pukul 17.00',
  'PPM Terjaga, PKM Tergali, PBP Berkembang, Penerimaan Gemilang'
)
on conflict (id) do update
set
  title = excluded.title,
  date_title = excluded.date_title,
  target = excluded.target,
  realisasi = excluded.realisasi,
  realisasi_label = excluded.realisasi_label,
  prognosa_pct = excluded.prognosa_pct,
  nasional_pct = excluded.nasional_pct,
  kanwil_pct = excluded.kanwil_pct,
  ranking_kanwil = excluded.ranking_kanwil,
  ranking_nasional = excluded.ranking_nasional,
  growth_bruto_kpp = excluded.growth_bruto_kpp,
  growth_neto_kpp = excluded.growth_neto_kpp,
  growth_bruto_kanwil = excluded.growth_bruto_kanwil,
  growth_neto_kanwil = excluded.growth_neto_kanwil,
  growth_bruto_nasional = excluded.growth_bruto_nasional,
  growth_neto_nasional = excluded.growth_neto_nasional,
  source_text = excluded.source_text,
  slogan = excluded.slogan;

-- Segarkan cache skema PostgREST agar tabel langsung terbaca oleh Data API
notify pgrst, 'reload schema';
