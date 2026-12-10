"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode
} from "react";
import { getProductBySlug } from "@/data/products";
import { sumLinesPence } from "@/lib/format";
import type { Product } from "@/types/product";

/**
 * Basket state for V1.
 *
 * - Persisted in localStorage (no account, no server session).
 * - Stores ONLY `{ slug, quantity }`. Prices and names are always re-read from
 *   src/data/products.ts, so a price change or product removal can never leave a
 *   stale figure sitting in someone's basket.
 * - Quantities are integers, clamped to 1..MAX_QUANTITY.
 */

export const CART_STORAGE_KEY = "feifan2020:cart:v1";
export const MAX_QUANTITY = 99;

export interface CartEntry {
  slug: string;
  quantity: number;
}

export interface CartLine {
  slug: string;
  quantity: number;
  product: Product;
  unitPricePence: number | null;
  lineTotalPence: number | null;
}

interface CartContextValue {
  /** Raw stored entries (may include slugs that are no longer published). */
  entries: CartEntry[];
  lines: CartLine[];
  /** Entries whose product no longer exists - surfaced so we can offer a clean-up. */
  unavailableEntries: CartEntry[];
  itemCount: number;
  subtotalPence: number | null;
  hasUnpricedItems: boolean;
  hydrated: boolean;
  addItem: (slug: string, quantity?: number) => void;
  setQuantity: (slug: string, quantity: number) => void;
  increment: (slug: string) => void;
  decrement: (slug: string) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
  removeUnavailable: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function clampQuantity(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.min(MAX_QUANTITY, Math.max(1, Math.trunc(value)));
}

function sanitiseEntries(input: unknown): CartEntry[] {
  if (!Array.isArray(input)) return [];
  const seen = new Set<string>();
  const result: CartEntry[] = [];
  for (const raw of input) {
    if (!raw || typeof raw !== "object") continue;
    const candidate = raw as { slug?: unknown; quantity?: unknown };
    if (typeof candidate.slug !== "string" || !candidate.slug) continue;
    if (typeof candidate.quantity !== "number") continue;
    if (seen.has(candidate.slug)) continue;
    seen.add(candidate.slug);
    result.push({ slug: candidate.slug, quantity: clampQuantity(candidate.quantity) });
  }
  return result;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<CartEntry[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const skipNextPersist = useRef(true);

  // Load once on mount.
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        setEntries(sanitiseEntries(JSON.parse(stored)));
      }
    } catch {
      // Corrupt or blocked storage: start with an empty basket, never crash.
      setEntries([]);
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist on every change after hydration.
  useEffect(() => {
    if (!hydrated) return;
    if (skipNextPersist.current) {
      skipNextPersist.current = false;
    }
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Quota or private-mode failure: the basket still works for this session.
    }
  }, [entries, hydrated]);

  // Keep other tabs in sync.
  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== CART_STORAGE_KEY) return;
      try {
        setEntries(event.newValue ? sanitiseEntries(JSON.parse(event.newValue)) : []);
      } catch {
        /* ignore malformed payloads from other tabs */
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const addItem = useCallback((slug: string, quantity = 1) => {
    if (!getProductBySlug(slug)) return;
    setEntries((current) => {
      const existing = current.find((entry) => entry.slug === slug);
      if (existing) {
        return current.map((entry) =>
          entry.slug === slug
            ? { ...entry, quantity: clampQuantity(entry.quantity + quantity) }
            : entry
        );
      }
      return [...current, { slug, quantity: clampQuantity(quantity) }];
    });
  }, []);

  const setQuantity = useCallback((slug: string, quantity: number) => {
    setEntries((current) => {
      if (quantity <= 0) return current.filter((entry) => entry.slug !== slug);
      return current.map((entry) =>
        entry.slug === slug ? { ...entry, quantity: clampQuantity(quantity) } : entry
      );
    });
  }, []);

  const increment = useCallback((slug: string) => {
    setEntries((current) =>
      current.map((entry) =>
        entry.slug === slug
          ? { ...entry, quantity: clampQuantity(entry.quantity + 1) }
          : entry
      )
    );
  }, []);

  const decrement = useCallback((slug: string) => {
    setEntries((current) =>
      current.flatMap((entry) => {
        if (entry.slug !== slug) return [entry];
        const next = entry.quantity - 1;
        return next <= 0 ? [] : [{ ...entry, quantity: next }];
      })
    );
  }, []);

  const removeItem = useCallback((slug: string) => {
    setEntries((current) => current.filter((entry) => entry.slug !== slug));
  }, []);

  const clearCart = useCallback(() => setEntries([]), []);

  const unavailableEntries = useMemo(
    () => entries.filter((entry) => !getProductBySlug(entry.slug)),
    [entries]
  );

  const removeUnavailable = useCallback(() => {
    setEntries((current) => current.filter((entry) => Boolean(getProductBySlug(entry.slug))));
  }, []);

  const lines = useMemo<CartLine[]>(() => {
    return entries.flatMap((entry) => {
      const product = getProductBySlug(entry.slug);
      if (!product) return [];
      const unitPricePence = product.pricePence;
      return [
        {
          slug: entry.slug,
          quantity: entry.quantity,
          product,
          unitPricePence,
          lineTotalPence:
            unitPricePence === null ? null : unitPricePence * entry.quantity
        }
      ];
    });
  }, [entries]);

  const itemCount = useMemo(
    () => lines.reduce((total, line) => total + line.quantity, 0),
    [lines]
  );

  const subtotalPence = useMemo(() => sumLinesPence(lines), [lines]);
  const hasUnpricedItems = subtotalPence === null && lines.length > 0;

  const value = useMemo<CartContextValue>(
    () => ({
      entries,
      lines,
      unavailableEntries,
      itemCount,
      subtotalPence,
      hasUnpricedItems,
      hydrated,
      addItem,
      setQuantity,
      increment,
      decrement,
      removeItem,
      clearCart,
      removeUnavailable
    }),
    [
      entries,
      lines,
      unavailableEntries,
      itemCount,
      subtotalPence,
      hasUnpricedItems,
      hydrated,
      addItem,
      setQuantity,
      increment,
      decrement,
      removeItem,
      clearCart,
      removeUnavailable
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside <CartProvider>.");
  }
  return context;
}
