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
  ('2026-12-16', array['NEO MILLENNISA RAHMATULBASITH'], array['IMAS DIAN PURWANDANI'], array['SINDIA FIRANTI'], array['SANDY MAHATMA PUTRA'])
on conflict (schedule_date) do update
set
  tpt_pagi = excluded.tpt_pagi,
  hd_pagi = excluded.hd_pagi,
  tpt_siang = excluded.tpt_siang,
  hd_siang = excluded.hd_siang;

-- Segarkan cache skema PostgREST agar tabel langsung terbaca oleh Data API
notify pgrst, 'reload schema';
