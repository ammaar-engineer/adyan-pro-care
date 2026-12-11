# Analisis Dokumen: AdyanPro Care Frontend Technical Architecture v1.0

## Ringkasan

Dokumen ini menetapkan arsitektur teknis frontend AdyanPro Care untuk Customer Webstore, Admin Dashboard, dan Employee PWA. Fokusnya mencakup stack teknologi, dependensi, struktur routing, design system, alur API, autentikasi dan otorisasi, keamanan PWA, standar pengembangan, quality gates, serta keputusan yang masih terbuka. Ini adalah baseline arsitektur; beberapa pustaka dan kebijakan masih diusulkan atau menunggu persetujuan.

## 1. Dependensi dan teknologi

### Stack utama


| Lapisan   | Teknologi            | Peran                                                                                         |
| --------- | -------------------- | --------------------------------------------------------------------------------------------- |
| Framework | Next.js App Router   | Routing, layouts, server rendering, serta route handlers untuk kebutuhan BFF yang disepakati. |
| Bahasa    | TypeScript strict    | Menentukan kontrak tipe untuk domain, komponen, respons API, dan form.                        |
| UI        | React + Tailwind CSS | Membangun komponen reusable dan styling berbasis utility.                                     |


### Dependensi yang diusulkan


| Dependensi                        | Kegunaan                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------ |
| Zod                               | Validasi payload dan form di frontend; backend tetap melakukan validasi final. |
| React Hook Form                   | Pengelolaan form dan error per field.                                          |
| TanStack Query                    | Cache, invalidation, mutation, retry, serta status loading/error untuk API.    |
| TanStack Table                    | Tabel admin dengan sorting, filter, dan pagination yang dikendalikan API.      |
| Lucide React                      | Ikon dengan satu set ikon yang konsisten.                                      |
| Vitest + Testing Library          | Unit test dan component test.                                                  |
| Playwright                        | End-to-end test untuk alur kritis.                                             |
| Web App Manifest + Service Worker | Installability PWA dan cache aset publik.                                      |


Dokumen juga merencanakan satu typed API client, endpoint dengan base path `/api/v1`, serta integrasi kontrak API/OpenAPI. Versi paket dan pilihan package manager belum dipastikan.

## 2. Halaman dan routing

Rute-rute berikut adalah rekomendasi implementasi dalam satu aplikasi Next.js dengan route groups terpisah, bukan konfirmasi bahwa semua halaman sudah dibangun.

### Customer Webstore

- `/` — homepage pelanggan.
- `/services` — katalog layanan.
- `/services/[slug]` — detail layanan.
- `/booking` — wizard booking untuk guest.
- `/booking/confirmation/[reference]` — konfirmasi booking; akses dan data sensitif harus dilindungi.
- `/tracking/[token]` — tracking guest berbasis token; aktifkan setelah kebijakan token/OTP disahkan.
- `/account/*` — profil, kendaraan, booking, invoice, dan warranty; memerlukan autentikasi.

### Admin Dashboard

- `/admin` — overview.
- `/admin/bookings` — daftar dan detail booking.
- `/admin/surveys` — survey dan quotation.
- `/admin/work-orders` — work orders dan assignment.
- `/admin/customers` — CRM dan kendaraan.
- `/admin/catalog` — layanan, paket, dan harga.
- `/admin/inventory` — material dan stock ledger.
- `/admin/sales` — invoice dan pembayaran.
- `/admin/finance` — akun, transaksi kas, dan pengeluaran.
- `/admin/hr` — karyawan, absensi, payroll, dan komisi.
- `/admin/warranty` — warranty dan klaim.
- `/admin/reports` — laporan.
- `/admin/settings` — pengaturan serta role/permission.

### Employee PWA

- `/employee` — beranda dan task inbox.
- `/employee/work-orders/[id]` — detail dan proses work order.
- `/employee/attendance` — absensi.
- `/employee/commissions` — komisi.
- `/employee/profile` — profil.

## 3. Warna dan sistem visual

Dokumen menetapkan penggunaan shared design system berdasarkan token dari UI/UX Design System v1.0. Token warna yang terlihat mencakup:

- **Primary:** `#0F766E`
- **Primary hover:** `#115E59`

Tipografi menggunakan Inter dengan fallback `system-ui`. Dokumen juga menyebut skala spacing 4, 8, 12, 16, 20, 24, 32, 40, dan 48 px serta penggunaan radius. Palet lengkap dan seluruh nilai token warna tidak tercantum dalam ringkasan sumber ini, sehingga warna lain tidak boleh diasumsikan.

Komponen yang direncanakan meliputi:

- **Primitives:** Button, IconButton, Input, Textarea, Select, dan komponen dasar lain.
- **Compositions:** FormField, SearchField, Date/TimeField, DataTable, dan komposisi form.
- **Feedback:** Alert, Toast, Skeleton, EmptyState, ErrorState, dan komponen status lainnya.
- **Domain patterns:** BookingStepper, BookingSummary, WorkOrderStep, dan pola domain terkait.
- **Aksesibilitas:** label terhubung ke input dan focus ring terlihat.

## 4. Sistem keamanan

### Autentikasi dan otorisasi

- Area admin dan employee wajib dilindungi autentikasi.
- Akses perlu dikendalikan oleh role/permission; frontend boleh menggunakan permission map untuk mengatur visibilitas, tetapi keputusan akses tetap harus divalidasi secara otoritatif oleh backend.
- Penanganan logout, session expiry, unauthorized (401), dan forbidden (403) harus konsisten.
- Matriks role-permission final masih merupakan keputusan terbuka.

### Guest dan data sensitif

- Guest booking merupakan alur publik dan tidak membuat akun otomatis.
- Guest tracking tidak boleh menampilkan data hanya berdasarkan reference yang mudah ditebak.
- Mekanisme tokenized link atau OTP WhatsApp belum diputuskan.
- Consent, retensi data guest, verifikasi WhatsApp, dan deduplikasi masih perlu ditetapkan.

### Token, rahasia, dan logging

- Jangan menyimpan access token atau secret di `localStorage`.
- Environment variables berawalan `NEXT_PUBLIC_*` hanya boleh memuat nilai yang aman dipublikasikan.
- Jangan mencatat password, OTP, token, data kontak penuh, atau informasi pembayaran ke log.
- Strategi penyimpanan dan pengelolaan sesi masih perlu dipastikan.

### API dan transaksi

- Backend adalah sumber kebenaran untuk harga, diskon, pajak, total invoice, ketersediaan, dan status bisnis.
- Mutasi create yang berpotensi dikirim ulang menggunakan `Idempotency-Key`.
- Gunakan typed API client dan kontrak respons/error yang konsisten.
- Jangan menganggap request berhasil sebelum server mengembalikan hasil yang menegaskan keberhasilan.

### PWA, cache, dan offline

- Precache dibatasi pada app shell, halaman offline statis, ikon, dan font.
- Aset statis berversi dapat menggunakan cache-first; data dinamis memakai strategi jaringan yang sesuai.
- Jangan cache booking, detail pelanggan, invoice, atau data absensi.
- Offline v1 hanya menyediakan banner offline dan shell read-only; mutasi offline ditunda sampai kebijakan disetujui.
- Service Worker memerlukan HTTPS di production; localhost dapat digunakan untuk pengembangan.

### Review dan pengujian keamanan

Security review perlu mencakup session storage, CSRF, XSS, kebijakan cache, dan retensi data. Build production, audit bundle, pengujian integrasi API, dan pemeriksaan keamanan merupakan bagian dari quality gates sebelum deployment.

## 5. Standar dan quality gates

- TypeScript strict; hindari `any`, gunakan `unknown` dan narrowing.
- Gunakan server components sebagai default; tambahkan client components hanya bila interaksi browser diperlukan.
- Simpan business logic di domain service/hooks, bukan di JSX atau komponen presentasional.
- Form harus memiliki schema, error per field, pending state, dan state hasil yang sesuai.
- Halaman data harus menangani loading, empty, error, dan permission state.
- Jangan menggandakan hardcode status bisnis; gunakan definisi bersama.
- Tanggal dan waktu mengikuti timezone eksplisit.
- Perubahan database/API harus melalui versi kontrak dan koordinasi.
- Lint dan typecheck wajib lulus sebelum merge.
- Jalankan unit/component tests, E2E alur kritis, responsive smoke test, accessibility smoke test, security review, serta production build dan audit bundle.

## 6. Keputusan yang masih terbuka

- Guest tracking menggunakan tokenized link atau OTP WhatsApp.
- Consent dan retensi data guest, verifikasi WhatsApp, serta deduplikasi.
- Matriks role-permission final.
- Offline queue dan conflict resolution PWA, serta validasi absensi.
- Endpoint, field, dan status enum final; OpenAPI starter masih berupa draf.
- Relasi booking-to-work-order, konsolidasi invoice, dan alur survey.
- Strategi autentikasi/sesi serta versi runtime, paket, dan package manager.

## Kesimpulan

Arsitektur mengusulkan frontend modular dalam satu aplikasi Next.js yang melayani tiga pengalaman: customer, admin, dan employee. Stack utama sudah dinyatakan, sementara sejumlah library masih usulan. Sistem keamanan berfokus pada autentikasi area internal, otorisasi berbasis permission, perlindungan data guest, pengelolaan token dan log, validasi server, serta pembatasan cache PWA. Sebelum implementasi penuh, keputusan sesi, guest tracking, role-permission, retensi data, dan perilaku offline perlu disahkan.