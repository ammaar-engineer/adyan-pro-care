/**
 * Definisi status bisnis bersama.
 * PRD §5: "Jangan menggandakan hardcode status bisnis; gunakan definisi bersama."
 * Semua label/tone status di UI harus bersumber dari sini.
 */

export type Tone = "neutral" | "accent" | "dark" | "warn" | "danger";

export interface StatusDef {
  label: string;
  tone: Tone;
}

export const BOOKING_STATUS = {
  new: { label: "Baru", tone: "neutral" },
  confirmed: { label: "Dikonfirmasi", tone: "accent" },
  awaiting_survey: { label: "Menunggu survey", tone: "warn" },
  done: { label: "Selesai", tone: "dark" },
  cancelled: { label: "Dibatalkan", tone: "danger" },
} satisfies Record<string, StatusDef>;

export const SURVEY_STATUS = {
  awaiting_quote: { label: "Menunggu quotation", tone: "warn" },
  quote_sent: { label: "Quotation terkirim", tone: "accent" },
  approved: { label: "Disetujui", tone: "dark" },
} satisfies Record<string, StatusDef>;

export const WORK_ORDER_STATUS = {
  unassigned: { label: "Belum di-assign", tone: "warn" },
  in_progress: { label: "Dikerjakan", tone: "accent" },
  qc: { label: "QC", tone: "dark" },
  done: { label: "Selesai", tone: "neutral" },
} satisfies Record<string, StatusDef>;

export const INVOICE_STATUS = {
  paid: { label: "Lunas", tone: "accent" },
  unpaid: { label: "Belum bayar", tone: "warn" },
  overdue: { label: "Lewat tempo", tone: "danger" },
} satisfies Record<string, StatusDef>;

export const WARRANTY_STATUS = {
  active: { label: "Aktif", tone: "accent" },
  claimed: { label: "Klaim diajukan", tone: "warn" },
  expired: { label: "Berakhir", tone: "neutral" },
} satisfies Record<string, StatusDef>;

export const STOCK_STATUS = {
  ok: { label: "Aman", tone: "accent" },
  low: { label: "Rendah", tone: "danger" },
} satisfies Record<string, StatusDef>;

export type BookingStatusKey = keyof typeof BOOKING_STATUS;
export type SurveyStatusKey = keyof typeof SURVEY_STATUS;
export type WorkOrderStatusKey = keyof typeof WORK_ORDER_STATUS;
export type InvoiceStatusKey = keyof typeof INVOICE_STATUS;
export type WarrantyStatusKey = keyof typeof WARRANTY_STATUS;
export type StockStatusKey = keyof typeof STOCK_STATUS;

export const TRACKING_STAGES = [
  "Booking dikonfirmasi",
  "Kendaraan diterima",
  "Pengerjaan servis",
  "Quality check",
  "Siap diambil",
] as const;
