import type {
  BookingStatusKey,
  InvoiceStatusKey,
  StockStatusKey,
  SurveyStatusKey,
  WarrantyStatusKey,
  WorkOrderStatusKey,
} from "./status";

/**
 * Data contoh (mock) untuk wireframe interaktif.
 * PRD §4: backend adalah sumber kebenaran untuk harga, total, ketersediaan, status.
 * Karena itu nilai uang dibiarkan placeholder ("Rp —") dan tidak dihitung di klien.
 */

export const BRANCHES = [
  "Cabang Utama",
  "Cabang Selatan",
  "Cabang Timur",
] as const;

export const TIME_SLOTS = [
  "09:00",
  "10:00",
  "11:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
] as const;

export interface Service {
  slug: string;
  name: string;
  category: string;
  duration: string;
  summary: string;
  benefits: string[];
  scope: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "ganti-oli",
    name: "Ganti Oli Mesin",
    category: "Perawatan rutin",
    duration: "± 45 menit",
    summary:
      "Penggantian oli mesin dengan oli berkualitas dan pemeriksaan ringan menyeluruh.",
    benefits: [
      "Mesin lebih halus dan awet",
      "Pemeriksaan 20 titik gratis",
      "Termasuk filter oli baru",
    ],
    scope: [
      "Drain oli lama",
      "Pasang filter oli",
      "Isi oli baru",
      "Cek kebocoran",
    ],
  },
  {
    slug: "servis-berkala",
    name: "Servis Berkala",
    category: "Perawatan rutin",
    duration: "± 90 menit",
    summary:
      "Paket servis berkala sesuai kilometer untuk menjaga performa kendaraan.",
    benefits: [
      "Cek menyeluruh",
      "Laporan kondisi kendaraan",
      "Rekomendasi perawatan",
    ],
    scope: ["Cek mesin", "Cek rem", "Cek kaki-kaki", "Cek cairan"],
  },
  {
    slug: "perbaikan-ac",
    name: "Perbaikan AC",
    category: "Perbaikan",
    duration: "± 120 menit",
    summary: "Diagnosis dan perbaikan sistem AC agar kembali dingin maksimal.",
    benefits: [
      "Diagnosis akurat",
      "Garansi pekerjaan 30 hari",
      "Isi freon sesuai kebutuhan",
    ],
    scope: [
      "Diagnosis kebocoran",
      "Cuci evaporator",
      "Isi freon",
      "Tes performa",
    ],
  },
  {
    slug: "paket-hemat-a",
    name: "Paket Hemat A",
    category: "Paket",
    duration: "± 2 jam",
    summary: "Ganti oli + servis berkala + cuci kendaraan dalam satu paket.",
    benefits: ["Lebih hemat", "Sekali datang", "Prioritas antrean"],
    scope: ["Ganti oli", "Servis berkala", "Cuci kendaraan"],
  },
  {
    slug: "tune-up",
    name: "Tune Up Mesin",
    category: "Perbaikan",
    duration: "± 150 menit",
    summary: "Optimasi performa mesin dan konsumsi bahan bakar.",
    benefits: [
      "Performa optimal",
      "Konsumsi BBM efisien",
      "Cek sistem pengapian",
    ],
    scope: ["Bersihkan injektor", "Cek busi", "Kalibrasi", "Tes jalan"],
  },
  {
    slug: "paket-hemat-b",
    name: "Paket Hemat B",
    category: "Paket",
    duration: "± 3 jam",
    summary: "Servis lengkap + perbaikan AC untuk kenyamanan berkendara.",
    benefits: ["Hemat biaya", "AC dingin", "Kendaraan prima"],
    scope: ["Servis berkala", "Perbaikan AC", "Cek kelistrikan"],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export interface Booking {
  reference: string;
  customer: string;
  phone: string;
  vehicle: string;
  plate: string;
  service: string;
  schedule: string;
  status: BookingStatusKey;
  branch: string;
}

export const BOOKINGS: Booking[] = [
  {
    reference: "BK-2F9A",
    customer: "Budi Santoso",
    phone: "+62 812•••• 0092",
    vehicle: "Toyota Avanza",
    plate: "B 1234 XYZ",
    service: "Ganti Oli Mesin",
    schedule: "Sab, 13 Des 2026 · 10:00",
    status: "confirmed",
    branch: "Cabang Utama",
  },
  {
    reference: "BK-1A2B",
    customer: "Siti Aminah",
    phone: "+62 813•••• 0104",
    vehicle: "Honda Brio",
    plate: "B 8899 KL",
    service: "Servis Berkala",
    schedule: "Sab, 13 Des 2026 · 13:00",
    status: "awaiting_survey",
    branch: "Cabang Selatan",
  },
];

export function getBooking(reference: string): Booking | undefined {
  return BOOKINGS.find(
    (b) => b.reference.toUpperCase() === reference.toUpperCase(),
  );
}

/** Booking yang dipakai untuk pratinjau di halaman tracking/konfirmasi. */
export const SAMPLE_BOOKING = BOOKINGS[0];

export interface Vehicle {
  name: string;
  plate: string;
  year: string;
  lastService: string;
}

export const ACCOUNT_VEHICLES: Vehicle[] = [
  {
    name: "Toyota Avanza",
    plate: "B 1234 XYZ",
    year: "2021",
    lastService: "13 Des 2026",
  },
];

export interface AccountBooking {
  reference: string;
  service: string;
  vehicle: string;
  schedule: string;
  status: BookingStatusKey;
}

export const ACCOUNT_BOOKINGS: AccountBooking[] = [
  {
    reference: "BK-2F9A",
    service: "Ganti Oli Mesin",
    vehicle: "Avanza · B 1234 XYZ",
    schedule: "13 Des · 10:00",
    status: "confirmed",
  },
  {
    reference: "BK-1A2B",
    service: "Servis Berkala",
    vehicle: "Avanza · B 1234 XYZ",
    schedule: "02 Nov · 09:00",
    status: "done",
  },
];

export const ACCOUNT_INVOICES = [
  { id: "INV-2201", status: "paid" as const },
  { id: "INV-2198", status: "paid" as const },
];

export const ACCOUNT_WARRANTIES = [
  { label: "Ganti Oli · 30 hari", status: "active" as const },
  { label: "Servis Berkala", status: "expired" as const },
];

export interface Survey {
  id: string;
  booking: string;
  customer: string;
  vehicle: string;
  status: SurveyStatusKey;
  estimate: string;
}

export const SURVEYS: Survey[] = [
  {
    id: "SRV-0044",
    booking: "BK-1A2B",
    customer: "Siti Aminah",
    vehicle: "Brio · B 8899 KL",
    status: "awaiting_quote",
    estimate: "Rp —",
  },
  {
    id: "SRV-0043",
    booking: "BK-7C3D",
    customer: "Andi Wijaya",
    vehicle: "Xpander · B 5566 MN",
    status: "quote_sent",
    estimate: "Rp —",
  },
  {
    id: "SRV-0042",
    booking: "BK-2F9A",
    customer: "Budi Santoso",
    vehicle: "Avanza · B 1234 XYZ",
    status: "approved",
    estimate: "Rp —",
  },
];

export interface WorkOrder {
  id: string;
  booking: string;
  customer: string;
  vehicle: string;
  technician: string | null;
  progress: number;
  status: WorkOrderStatusKey;
}

export const WORK_ORDERS: WorkOrder[] = [
  {
    id: "WO-1180",
    booking: "BK-2F9A",
    customer: "Budi Santoso",
    vehicle: "Avanza · B 1234 XYZ",
    technician: "Rudi Hartono",
    progress: 60,
    status: "in_progress",
  },
  {
    id: "WO-1179",
    booking: "BK-4E5F",
    customer: "Dewi Lestari",
    vehicle: "Avanza · B 1122 OP",
    technician: null,
    progress: 0,
    status: "unassigned",
  },
  {
    id: "WO-1178",
    booking: "BK-1A2B",
    customer: "Siti Aminah",
    vehicle: "Brio · B 8899 KL",
    technician: "Joko Prasetyo",
    progress: 100,
    status: "qc",
  },
];

export interface Customer {
  id: string;
  name: string;
  initials: string;
  contactMasked: string;
  vehicles: number;
  status: "Aktif" | "Baru" | "Pasif";
  since: string;
}

export const CUSTOMERS: Customer[] = [
  {
    id: "CUST-0092",
    name: "Budi Santoso",
    initials: "BS",
    contactMasked: "•••• 0092",
    vehicles: 1,
    status: "Aktif",
    since: "2024",
  },
  {
    id: "CUST-0104",
    name: "Siti Aminah",
    initials: "SA",
    contactMasked: "•••• 0104",
    vehicles: 1,
    status: "Aktif",
    since: "2024",
  },
  {
    id: "CUST-0117",
    name: "Andi Wijaya",
    initials: "AW",
    contactMasked: "•••• 0117",
    vehicles: 2,
    status: "Baru",
    since: "2026",
  },
  {
    id: "CUST-0120",
    name: "Dewi Lestari",
    initials: "DL",
    contactMasked: "•••• 0120",
    vehicles: 1,
    status: "Pasif",
    since: "2023",
  },
];

export interface CatalogItem {
  name: string;
  category: string;
  price: string;
  usage: string;
  status: "Aktif" | "Draft";
}

export const CATALOG: CatalogItem[] = [
  {
    name: "Ganti Oli Mesin",
    category: "Perawatan rutin",
    price: "Rp —",
    usage: "128 trx",
    status: "Aktif",
  },
  {
    name: "Servis Berkala",
    category: "Perawatan rutin",
    price: "Rp —",
    usage: "96 trx",
    status: "Aktif",
  },
  {
    name: "Perbaikan AC",
    category: "Perbaikan",
    price: "Rp —",
    usage: "42 trx",
    status: "Aktif",
  },
  {
    name: "Paket Hemat A",
    category: "Paket",
    price: "Rp —",
    usage: "31 trx",
    status: "Draft",
  },
];

export interface Material {
  name: string;
  sku: string;
  stock: number;
  min: number;
  status: StockStatusKey;
}

export const MATERIALS: Material[] = [
  { name: "Oli 5W-30 (4L)", sku: "OL-530", stock: 12, min: 5, status: "ok" },
  { name: "Freon R134a", sku: "FR-134", stock: 3, min: 6, status: "low" },
  { name: "Filter Oli", sku: "FL-OL", stock: 20, min: 8, status: "ok" },
  { name: "Kampas Rem", sku: "BR-01", stock: 2, min: 4, status: "low" },
];

export interface Invoice {
  id: string;
  customer: string;
  source: string;
  total: string;
  due: string;
  status: InvoiceStatusKey;
}

export const INVOICES: Invoice[] = [
  {
    id: "INV-2201",
    customer: "Budi Santoso",
    source: "WO-1180",
    total: "Rp —",
    due: "15 Des",
    status: "paid",
  },
  {
    id: "INV-2200",
    customer: "Siti Aminah",
    source: "WO-1178",
    total: "Rp —",
    due: "16 Des",
    status: "unpaid",
  },
  {
    id: "INV-2198",
    customer: "Andi Wijaya",
    source: "WO-1170",
    total: "Rp —",
    due: "10 Des",
    status: "overdue",
  },
];

export interface Employee {
  id: string;
  name: string;
  initials: string;
  role: string;
  activeWO: number;
  status: "Aktif" | "Cuti";
}

export const EMPLOYEES: Employee[] = [
  {
    id: "EMP-0031",
    name: "Rudi Hartono",
    initials: "RH",
    role: "Teknisi",
    activeWO: 2,
    status: "Aktif",
  },
  {
    id: "EMP-0032",
    name: "Joko Prasetyo",
    initials: "JP",
    role: "Teknisi",
    activeWO: 1,
    status: "Aktif",
  },
  {
    id: "EMP-0040",
    name: "Maya Putri",
    initials: "MP",
    role: "Kasir",
    activeWO: 0,
    status: "Aktif",
  },
  {
    id: "EMP-0044",
    name: "Bayu Saputra",
    initials: "BS",
    role: "Teknisi",
    activeWO: 0,
    status: "Cuti",
  },
];

export interface Warranty {
  id: string;
  customer: string;
  source: string;
  validUntil: string;
  status: WarrantyStatusKey;
}

export const WARRANTIES: Warranty[] = [
  {
    id: "WR-0044",
    customer: "Budi Santoso",
    source: "INV-2201",
    validUntil: "12 Jan 2027",
    status: "active",
  },
  {
    id: "WR-0043",
    customer: "Siti Aminah",
    source: "INV-2200",
    validUntil: "10 Jan 2027",
    status: "claimed",
  },
  {
    id: "WR-0040",
    customer: "Andi Wijaya",
    source: "INV-2198",
    validUntil: "01 Jan 2027",
    status: "expired",
  },
];

/** Metrik dashboard (nilai uang tetap placeholder). */
export const OVERVIEW_KPIS = [
  {
    label: "Booking hari ini",
    value: "12",
    hint: "+3 vs kemarin",
    href: "/admin/bookings",
  },
  {
    label: "Work order aktif",
    value: "8",
    hint: "3 belum di-assign",
    href: "/admin/work-orders",
  },
  {
    label: "Invoice belum bayar",
    value: "5",
    hint: "2 jatuh tempo",
    href: "/admin/sales",
  },
  {
    label: "Pendapatan bulan ini",
    value: "Rp —",
    hint: "dari server",
    href: "/admin/finance",
  },
] as const;

export const OVERVIEW_ATTENTION = [
  {
    label: "3 survey menunggu quotation",
    module: "Surveys",
    href: "/admin/surveys",
  },
  {
    label: "3 WO belum di-assign",
    module: "Work Orders",
    href: "/admin/work-orders",
  },
  { label: "2 invoice jatuh tempo", module: "Sales", href: "/admin/sales" },
  {
    label: "4 material stok rendah",
    module: "Inventory",
    href: "/admin/inventory",
  },
] as const;

export const RECENT_ACTIVITY = [
  {
    time: "10:24",
    entity: "BK-2F9A",
    activity: "Booking baru masuk",
    by: "Guest",
    status: "Baru",
  },
  {
    time: "10:10",
    entity: "WO-1180",
    activity: "Ditugaskan ke teknisi",
    by: "Admin",
    status: "Assigned",
  },
  {
    time: "09:52",
    entity: "INV-2201",
    activity: "Pembayaran diterima",
    by: "Kasir",
    status: "Lunas",
  },
  {
    time: "09:30",
    entity: "CUST-0092",
    activity: "Data pelanggan diperbarui",
    by: "CRM",
    status: "—",
  },
] as const;

/** Data mingguan untuk grafik tren (persen tinggi relatif). */
export const TREND_BARS = [
  { day: "Sen", pct: 45 },
  { day: "Sel", pct: 60 },
  { day: "Rab", pct: 52 },
  { day: "Kam", pct: 78 },
  { day: "Jum", pct: 66 },
  { day: "Sab", pct: 92, active: true },
  { day: "Min", pct: 70 },
] as const;

export const EMPLOYEE_TASKS = [
  {
    id: "WO-1180",
    title: "Ganti Oli · Toyota Avanza",
    customer: "Budi Santoso",
    time: "10:00",
    status: "in_progress" as const,
  },
  {
    id: "WO-1178",
    title: "Servis Berkala · Honda Brio",
    customer: "Siti Aminah",
    time: "13:00",
    status: "qc" as const,
  },
  {
    id: "WO-1175",
    title: "Perbaikan AC · Xpander",
    customer: "Andi Wijaya",
    time: "15:00",
    status: "unassigned" as const,
  },
];
