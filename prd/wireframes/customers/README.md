# Wireframe Customer Webstore — Rencana

Dokumen ini merencanakan wireframe untuk seluruh rute **Customer Webstore** di
[`prd/MVP.md`](../MVP.md). Wireframe bersifat *low-fidelity* (grayscale, fokus struktur &
alur), bukan visual final.

> Buka [`index.html`](index.html) untuk galeri yang menautkan semua wireframe.

## Prinsip

- **Mobile-first**: grid menyusut ke satu kolom, sidebar menjadi drawer/tab, CTA utama selalu terlihat.
- **Guest-friendly**: booking & tracking tidak memaksa pembuatan akun.
- **Keamanan data**: konfirmasi/tracking hanya menampilkan data setelah otorisasi; reference bukan bukti akses.
- **Backend sebagai sumber kebenaran**: harga, total, ketersediaan, status ditampilkan dari server (ditandai `Rp —`).
- **State wajib**: loading, empty, error, dan unauthorized untuk halaman data.
- **Token warna** dibatasi primary `#0F766E` / hover `#115E59`; palet lain menunggu design system final.

## Pemetaan rute → wireframe

| Rute | File | Layout inti |
| --- | --- | --- |
| `/` | [`customer-home.html`](customer-home.html) | Header publik → hero (2 kolom) → katalog layanan (grid 4) → paket unggulan (grid 3) → alur 4 langkah → bukti kepercayaan → CTA penutup → footer. |
| `/services` | [`customer-services.html`](customer-services.html) | Header → judul + pencarian + filter cepat → sidebar filter (drawer di mobile) + grid kartu layanan → pagination. |
| `/services/[slug]` | [`customer-service-detail.html`](customer-service-detail.html) | Header → breadcrumb → galeri (kiri) + ringkasan/CTA sticky (kanan) → konten bertab (deskripsi, cakupan, harga, FAQ) + panel paket/FAQ. |
| `/booking` | [`customer-booking.html`](customer-booking.html) | Header ringkas → stepper 5 langkah → form satu langkah per layar + ringkasan booking persisten; perilaku mobile ditampilkan. |
| `/booking/confirmation/[reference]` | [`customer-booking-confirmation.html`](customer-booking-confirmation.html) | Status sukses → kartu referensi → ringkasan booking → langkah berikutnya → CTA tracking/kalender → catatan keamanan. |
| `/tracking/[token]` | [`customer-tracking.html`](customer-tracking.html) | Gerbang verifikasi (OTP/token) di kiri + pratinjau status/timeline di kanan (terkunci sampai lolos) → ringkasan info minimal. |
| `/account/*` | [`customer-account.html`](customer-account.html) | Header akun → sidenav (Profil, Kendaraan, Booking, Invoice, Warranty) + area konten; contoh “Booking” dengan tabel & ringkasan; versi mobile dengan tab + kartu. |

## Template bersama yang dipakai ulang

1. **Public header** — logo, navigasi, akses akun, CTA booking. Varian ringkas untuk booking/tracking/konfirmasi.
2. **Footer** — empat kolom tautan & identitas.
3. **Service card** — dipakai di homepage, katalog, dan detail terkait.
4. **Booking summary** — dipakai di wizard dan konfirmasi.
5. **Account shell** — sidebar desktop, tab mobile.

## Keputusan terbuka yang memengaruhi wireframe

- Guest tracking: token bertanda tangan vs OTP WhatsApp (mempengaruhi halaman `/tracking`).
- Verifikasi WhatsApp, consent & retensi data guest (mempengaruhi langkah Kontak & konfirmasi).
- Definisi status bisnis final (mempengaruhi label & timeline).
- Palet & token lengkap dari design system (mempengaruhi warna di luar primary).

## Struktur file

```
prd/wireframes/
├── index.html                        # galeri / indeks
├── README.md                         # dokumen rencana ini
├── assets/wireframe.css              # kit gaya wireframe bersama
├── customer-home.html
├── customer-services.html
├── customer-service-detail.html
├── customer-booking.html
├── customer-booking-confirmation.html
├── customer-tracking.html
└── customer-account.html
```
