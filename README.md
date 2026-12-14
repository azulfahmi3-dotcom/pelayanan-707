# Monitoring Pelayanan 707 (Skema Hybrid + Supabase Cloud Sync + GitHub Pages)

Portal cepat berbasis **web statis ringan (PWA)** yang terhubung ke ekosistem **Microsoft 365** kantor serta **Supabase** (untuk sinkronisasi jadwal TPT & Helpdesk *real-time* ke semua HP dan PC pegawai).

- **Sisi Depan (GitHub Pages):** Terbuka di bawah 1 detik di HP maupun PC, responsif (1 kolom HP, 3 kolom PC), memiliki sakelar **Mode TV**, pencarian cepat (termasuk **Hasil Cepat Nomor HP AR**), **Kelola / Tukar Jadwal Visual 3 Tab**, **Bank Solusi / FAQ**, dan **kunci PIN sederhana**.
- **Sinkronisasi Jadwal (Supabase):** 1 kali koordinator mengunggah jadwal bulanan atau menukar jadwal, seluruh HP & PC pegawai langsung melihat jadwal terbaru.
- **Sisi Belakang Data Sensitif (Microsoft 365):** Seluruh data Wajib Pajak, rekap monitoring, dan file Excel asli tetap terkunci akun dinas Microsoft 365.

---

## Langkah 1: Siapkan Database Gratis di Supabase (~5 Menit)

1. Daftar / login gratis di [supabase.com](https://supabase.com) lalu klik **New Project** (pilih region **Singapore** agar akses dari Indonesia paling cepat).
2. Setelah proyek siap, buka menu **SQL Editor → New Query**.
3. Buka file `supabase-schema.sql`, salin seluruh isinya, tempel ke SQL Editor Supabase, lalu klik **Run**.
   - Tabel `public.piket_schedules`, hak akses Data API, **Row Level Security (RLS)**, dan data awal **Desember 2026 (tanggal 1–16)** akan otomatis terbentuk.
4. Amankan pendaftaran user:
   - Buka **Authentication → Sign In / Providers** → matikan **Allow new users to sign up** agar orang luar tidak bisa mendaftar akun.
5. Buat 1 akun **Koordinator** untuk mengedit/upload jadwal:
   - Buka **Authentication → Users → Add user → Create new user**.
   - Masukkan email dan password koordinator, centang **Auto Confirm User**, lalu klik **Create user**.
6. Ambil **Project URL** dan **Publishable Key**:
   - Buka **Project Settings → API Keys** (atau **Data API**).
   - Salin **Project URL** (`https://xxxx.supabase.co`) dan **Publishable Key** (`sb_publishable_...`).
   - **PENTING:** Jangan pernah menggunakan *Secret Key* / `service_role` di file frontend!
7. Tempelkan ke file `config.js`:
   ```js
   supabase: {
     url: "https://xxxx.supabase.co",
     publishableKey: "sb_publishable_...",
     table: "piket_schedules"
   },
   ```

---

## Langkah 2: Tayangkan Gratis di GitHub Pages (~3 Menit)

1. Login ke [github.com](https://github.com) lalu klik **+ → New repository** (misalnya beri nama `pelayanan-707`, visibilitas **Public** agar GitHub Pages gratis aktif).
2. Unggah seluruh isi folder `monitoring-pelayanan-707` ke branch `main`:
   - **Lewat browser:** klik **uploading an existing file**, lalu tarik seluruh file & folder `icons/` → klik **Commit changes**.
   - **Atau lewat terminal (Git):**
     ```bash
     git init
     git add .
     git commit -m "Deploy Monitoring Pelayanan 707"
     git branch -M main
     git remote add origin https://github.com/<username>/pelayanan-707.git
     git push -u origin main
     ```
3. Aktifkan GitHub Pages:
   - Masuk ke **Settings → Pages**.
   - Di **Build and deployment → Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
4. Tunggu 1–2 menit hingga alamat `https://<username>.github.io/pelayanan-707/` aktif.

---

## Langkah 3: Cara Pakai Sehari-hari & Pasang di HP

### Pasang ke Layar Utama HP (*Add to Home Screen*)
- **Android (Chrome/Edge):** Buka link GitHub Pages → ketuk **⋮** (kanan atas) → pilih **Tambahkan ke layar utama** / **Install app**.
- **iPhone (Safari):** Buka link → ketuk tombol **Share** → pilih **Tambah ke Layar Utama**.

### Cara Koordinator Upload / Tukar Jadwal (Sinkron ke Semua HP & PC)
1. Buka portal → klik **📅 Kelola / Tukar Jadwal**.
2. Pada bar biru di bagian atas dialog, klik **Masuk Koordinator** lalu login memakai email & password yang dibuat di Supabase.
3. Setelah muncul indikator hijau **☁️ Cloud Sync Aktif**, setiap kali Anda:
   - Menukar jadwal di Tab **⇄ Tukar Jadwal**
   - Menambah/menghapus nama di Tab **📅 Lihat & Edit**
   - Mengunggah file `.csv` / `.xlsx` di Tab **📂 Upload Bulanan**
   perubahan otomatis tersimpan ke Supabase dan langsung tampil di seluruh HP & PC pegawai saat membuka portal!
