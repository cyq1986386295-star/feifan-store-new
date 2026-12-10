/**
 * Money formatting.
 *
 * All amounts in this codebase are INTEGER CENTS (USD minor units) so that
 * totals never drift through floating point maths.
 */

export const USD = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

/** Format integer cents as USD. */
export function formatPence(cents: number | null | undefined): string {
  if (cents === null || cents === undefined || !Number.isFinite(cents)) return "Price unavailable";
  return USD.format(Math.round(cents) / 100);
}

export function isPriceAvailable(pence: number | null | undefined): pence is number {
  return typeof pence === "number" && Number.isFinite(pence);
}

/** True when at least one line has no approved price. */
export function hasUnpricedLines(lines: { unitPricePence: number | null }[]): boolean {
  return lines.some((line) => !isPriceAvailable(line.unitPricePence));
}

/** Sum of line totals in integer cents. */
export function sumLinesPence(lines: { unitPricePence: number | null; quantity: number }[]): number | null {
  if (lines.length === 0) return 0;
  if (hasUnpricedLines(lines)) return null;
  return lines.reduce((total, line) => total + (line.unitPricePence ?? 0) * line.quantity, 0);
}

export function formatDateUK(value: Date | string): string {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

/** Policy pages show a "last updated" date; V1 ships with this baseline. */
export const POLICY_LAST_UPDATED = "2026-12-09";
