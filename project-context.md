# Project Context — Website Kelas Kebaktian Vihara

## 1. **Tujuan Utama Proyek**

Membuat website publik yang ramah lansia (usia 60+) untuk melihat dan mendaftar kelas kebaktian di beberapa vihara, dengan data terhubung ke AppSheet. Website harus sangat mudah digunakan, cepat diakses, dan dapat berfungsi sebagai pusat informasi kegiatan vihara.

Website ini juga mencakup halaman admin untuk pengelola vihara untuk mengelola kelas, melihat pendaftar, dan memantau jadwal.

---

## 2. **Target Pengguna & Kebutuhan Khusus**

### **2.1. Pengguna Publik (Umat)**

* Mayoritas berusia **60 tahun ke atas**.
* Membutuhkan teks besar dan jelas.
* Navigasi sederhana dan tidak membingungkan.
* Menghindari fitur yang terlalu teknis.
* Akses cepat bahkan pada perangkat lama.
* Perlu konfirmasi jelas saat mendaftar kelas.

### **2.2. Admin Vihara**

* Bisa mengubah data kelas.
* Melihat daftar pendaftar dan status.
* Integrasi dengan AppSheet sebagai database master.

---

## 3. **Platform Frontend**

* **Framework:** Next.js (App Router)
* **Styling:** TailwindCSS
* **Komponen UI:** shadcn/ui
* **Font:** `next/font`, ukuran besar untuk aksesibilitas
* **Hosting:** Vercel (opsional Netlify)

Alasan: Next.js memudahkan integrasi API, mendukung SSR/SSG, dan memberikan performa cepat untuk lansia.

---

## 4. **Sumber Data & Integrasi Database**

### **4.1 Database Utama: AppSheet**

AppSheet menjadi sumber data utama untuk:

* Daftar kelas
* Lokasi vihara
* Jadwal
* Pendaftaran umat
* Status kehadiran

### **4.2 Integrasi Melalui AppSheet API**

Website akan menggunakan **AppSheet REST API** dengan dua fungsi utama:

1. **GET kelas** → mengambil data kelas aktif
2. **POST pendaftaran** → mengirim data pendaftar ke tabel AppSheet

API key disimpan di environment variable Next.js.

---

## 5. **Fitur Utama Website**

### **5.1 Halaman Publik (Umat)**

* Beranda: informasi singkat & CTA "Lihat Kelas Kebaktian"
* Daftar kelas:

  * Nama kelas
  * Lokasi vihara
  * Jadwal (tanggal & jam)
  * Tombol "Daftar"
* Halaman detail kelas
* Form pendaftaran kelas (input sederhana):

  * Nama lengkap
  * Nomor telepon
  * Usia (opsional)
  * Pilihan tanggal (jika kelas banyak sesi)
* Konfirmasi pendaftaran

### **5.2 Halaman Admin**

* Login sederhana
* Lihat daftar kelas (list view)
* Lihat pendaftaran (table view)
* Tambah/edit kelas (opsional tergantung AppSheet)
* Sinkronisasi dengan AppSheet otomatis

---

## 6. **Experience & Accessibility Requirements**

* Ukuran font besar minimal **16–20px**
* Kontras tinggi: kombinasi **hitam/emas/putih** untuk nuansa vihara
* Tombol besar (minimal 48px height)
* Navigasi maksimal 3 klik ke tujuan utama
* Bahasa sederhana dan jelas
* Tidak ada animasi berlebihan (hindari kebingungan pengguna lansia)

---

## 7. **Struktur Project (Next.js)**

```
/app
  /kelas
    page.tsx
    [id]/page.tsx
  /daftar
    page.tsx
  /admin
    page.tsx
  /api
    /kelas
      route.ts (GET)
    /daftar
      route.ts (POST)
/lib
  /appsheet
    getClasses.ts
    registerClass.ts
/components
  ui (shadcn components)
  cards
  layouts
```

---

## 8. **API Rules untuk Code Agent**

### GET data kelas:

* Panggil AppSheet API menggunakan GET
* Cache di Next.js apabila memungkinkan
* Hanya ambil kelas aktif (status = "aktif")

### POST pendaftaran:

* Validasi input sebelum kirim ke AppSheet
* Endpoint hanya menerima:

  * nama
  * telepon
  * id_kelas
  * tanggal_sesi (opsional)
* Berikan response jelas sukses/gagal

---

## 9. **Style Guide**

* Tone warna: putih, emas, merah marun (nuansa vihara)
* Komponen shadcn/ui seperti Card, Button, Input
* Gunakan `rounded-xl`, `shadow-md`, `p-4`
* Aturan typografi:

  * Judul: text-3xl
  * Subjudul: text-xl
  * Konten: text-lg

---

## 10. **Tujuan Akhir**

Website ini akan menjadi:

* Pusat informasi kegiatan vihara
* Tempat umat mendaftar kelas dengan mudah
* Platform sederhana untuk admin dalam mengelola data kelas
* Terhubung otomatis dengan AppSheet sebagai sumber data utama

Proyek harus mengutamakan **kesederhanaan, kecepatan, dan aksesibilitas untuk lansia**.
