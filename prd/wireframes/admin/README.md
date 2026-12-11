# Wireframe Admin Dashboard — Rencana

Wireframe *low-fidelity* untuk seluruh rute **Admin Dashboard** di
[`prd/MVP.md`](../../MVP.md). Fokus struktur &amp; alur, bukan visual final.
Semua halaman memakai **shell admin yang sama** agar relasi antar-halaman terlihat jelas.

> Buka [`index.html`](index.html) untuk galeri + peta relasi.

## Prinsip

- **Satu shell**: sidebar (nav bergrup) + topbar (global search, notif, profil, role) + breadcrumb + page header + **panel “record terkait”**.
- **Empat template** yang dipakai ulang: `Dashboard`, `List → Detail`, `List + Form`, `Config`.
- **Relasi eksplisit**: tombol lintas-modul di detail + panel “Record terkait” + `relationmap` di tiap halaman.
- **Entity chip & status badge konsisten**; klik entitas = lompat ke record terkait.
- **State wajib**: loading (skeleton), empty, error, 403/permission di tiap halaman data.
- **Backend otoritatif**: angka uang &amp; status dari server; permission map hanya menyembunyikan.
- **Token warna** dibatasi primary `#0F766E`; palet lain menunggu design system final.

## Pemetaan rute → wireframe

| Rute | File | Template | Relasi keluar (utama) |
| --- | --- | --- | --- |
| `/admin` | [`admin-overview.html`](admin-overview.html) | Dashboard | KPI &amp; antrean → Bookings, Work Orders, Sales, Finance, Surveys, Inventory |
| `/admin/bookings` | [`admin-bookings.html`](admin-bookings.html) | List → Detail | Customer, Vehicle, Survey, Work Order, Invoice |
| `/admin/surveys` | [`admin-surveys.html`](admin-surveys.html) | List → Detail | Booking asal, Customer, Quotation → Work Order |
| `/admin/work-orders` | [`admin-work-orders.html`](admin-work-orders.html) | List → Detail | Booking, Customer, HR (teknisi), Inventory (material), Invoice |
| `/admin/customers` | [`admin-customers.html`](admin-customers.html) | List → Detail | Booking, WO, Invoice, Warranty, Vehicles (hub) |
| `/admin/catalog` | [`admin-catalog.html`](admin-catalog.html) | List + Form | Booking, Quotation, Work Order, Invoice (dipakai) |
| `/admin/inventory` | [`admin-inventory.html`](admin-inventory.html) | List → Detail | Work Order (keluar), Finance/PO (masuk) |
| `/admin/sales` | [`admin-sales.html`](admin-sales.html) | List → Detail | Work Order, Booking, Customer, Finance |
| `/admin/finance` | [`admin-finance.html`](admin-finance.html) | List + Form | Sales (masuk), Inventory (keluar) → Reports |
| `/admin/hr` | [`admin-hr.html`](admin-hr.html) | List → Detail | Work Order (assignment), Sales/WO (komisi) |
| `/admin/warranty` | [`admin-warranty.html`](admin-warranty.html) | List → Detail | Customer, Invoice, Work Order asal, WO klaim |
| `/admin/reports` | [`admin-reports.html`](admin-reports.html) | Dashboard | Bookings, Sales, Finance, Inventory, HR |
| `/admin/settings` | [`admin-settings.html`](admin-settings.html) | Config | Role/permission → semua modul |

## Peta relasi antar-halaman

```
Customer ──< Vehicle
   │
   └──< Booking ──> Survey ──> Quotation ──> Work Order ──> Invoice ──> Payment ──> Warranty
                                              │  │             │
                                              │  └─> Inventory (material terpakai)
                                              │                    │
                                              └─> HR (teknisi / assignment / komisi)
                                                                   │
Sales ──> Finance <── Inventory (pembelian)                       │
Reports <── (Bookings, Sales, Finance, Inventory, HR) ─────────────┘
Settings (role/permission) ──mengatur akses──> semua modul
```

## Konvensi relasi UI

- **Entity chip** — pelanggan (avatar + nama + ID), kendaraan (plat + model); klik → record.
- **Aksi lintas-modul** di detail: “Lihat Pelanggan”, “Buat Work Order”, “Buat Invoice”, “Assign Teknisi”.
- **Panel “Record terkait”** di setiap detail — jembatan ke entitas terhubung.
- **Global search + breadcrumb + deep-link** (`/admin/{modul}/[id]`).
- **Detail = sub-rute** untuk share/deep-link; opsi **drawer** untuk quick-view dari list (template sama).

## Keputusan terbuka yang memengaruhi wireframe

- Relasi booking-to-work-order, konsolidasi invoice, alur survey (menentukan halaman perantara/konversi).
- Matriks role-permission final (isi sidebar &amp; tombol per role).
- Status enum final &amp; OpenAPI (label status, kolom tabel).
- Offline/validasi absensi (HR/attendance).
- Definisi metrik Reports (KPI Overview &amp; Reports).

## Struktur file

```
prd/wireframes/admin/
├── index.html                 # galeri + peta relasi
├── README.md                  # dokumen rencana ini
├── assets/admin-wireframe.css # kit gaya (terisolasi, khusus admin)
├── admin-overview.html
├── admin-bookings.html
├── admin-surveys.html
├── admin-work-orders.html
├── admin-customers.html
├── admin-catalog.html
├── admin-inventory.html
├── admin-sales.html
├── admin-finance.html
├── admin-hr.html
├── admin-warranty.html
├── admin-reports.html
└── admin-settings.html
```
