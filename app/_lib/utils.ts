export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Placeholder mata uang — PRD: harga/total adalah sumber kebenaran backend. */
export const PRICE_PLACEHOLDER = "Rp —";
