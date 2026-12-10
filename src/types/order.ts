/**
 * Order domain types - reserved for the checkout work that follows V1.
 *
 * V1 has NO checkout and NO payment: the basket only feeds an enquiry. These
 * types exist so the future payment integration (see docs/ANTOM-INTEGRATION.md)
 * has a stable contract and cannot accidentally introduce float money.
 */

export type CurrencyCode = "USD";

export type OrderStatus =
  | "draft"
  | "enquiry"
  | "pending-payment"
  | "paid"
  | "fulfilled"
  | "cancelled"
  | "refunded";

export interface OrderCustomer {
  fullName: string;
  email: string;
  phone?: string;
}

export interface OrderAddress {
  line1: string;
  line2?: string;
  city: string;
  county?: string;
  postcode: string;
  /** ISO 3166-1 alpha-2. */
  countryCode: string;
}

export interface OrderLine {
  /** Product slug, matching src/data/products.ts. */
  productSlug: string;
  sku: string;
  name: string;
  quantity: number;
  /** Integer pence. */
  unitPricePence: number;
}

export interface OrderTotals {
  /** Integer pence. */
  subtotalPence: number;
  shippingPence: number;
  taxPence: number;
  totalPence: number;
}

export interface Order {
  id: string;
  /** ISO 8601 timestamp. */
  createdAt: string;
  status: OrderStatus;
  currency: CurrencyCode;
  lines: OrderLine[];
  customer: OrderCustomer;
  shippingAddress?: OrderAddress;
  billingAddress?: OrderAddress;
  totals: OrderTotals;
  /** Provider transaction reference, once a payment exists. */
  paymentReference?: string;
  notes?: string;
}

/** Shape of the enquiry payload the storefront posts (no payment data). */
export interface EnquiryPayload {
  name: string;
  email: string;
  phone?: string;
  message: string;
  items: {
    productSlug: string;
    name: string;
    quantity: number;
    /** Integer pence or null when the price is still on request. */
    unitPricePence: number | null;
  }[];
  /** Integer pence subtotal, or null when any line is unpriced. */
  subtotalPence: number | null;
  source: string;
  submittedAt: string;
}
